<?php
namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use PDO;
use Throwable;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
class InstallerController {
 private function installed(): bool { return file_exists(storage_path('framework/bedahe-installed.lock')) || (bool) env('BEDAHE_INSTALLED', false); }
 public function show(): View|RedirectResponse {
  if ($this->installed()) return to_route('login')->with('status', __('The application is already installed.'));
  $checks=['PHP 8.2+'=>version_compare(PHP_VERSION,'8.2.0','>='),'PDO'=>extension_loaded('pdo'),'PDO MySQL'=>extension_loaded('pdo_mysql'),'OpenSSL'=>extension_loaded('openssl'),'Mbstring'=>extension_loaded('mbstring'),'Fileinfo'=>extension_loaded('fileinfo'),'Storage writable'=>is_writable(storage_path()),'Bootstrap cache writable'=>is_writable(base_path('bootstrap/cache'))];
  return view('installer',compact('checks'));
 }
 public function install(Request $request): RedirectResponse {
  if ($this->installed()) abort(404);
  $d=$request->validate(['locale'=>'required|in:fa,en','db_host'=>'required|string|max:190','db_port'=>'required|integer|between:1,65535','db_name'=>'required|string|max:64|regex:/^[A-Za-z0-9_]+$/','db_username'=>'required|string|max:190','db_password'=>'nullable|string|max:255','admin_name'=>'required|string|max:120','admin_email'=>'required|email|max:190','admin_password'=>'required|string|min:12|confirmed']);
  try { $pdo=new PDO("mysql:host={$d['db_host']};port={$d['db_port']};dbname={$d['db_name']};charset=utf8mb4",$d['db_username'],$d['db_password']??'',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>5]); $pdo->query('SELECT 1'); }
  catch(Throwable $e){ return back()->withInput()->withErrors(['database'=>__('Could not connect to database. Create it in phpMyAdmin and verify credentials.')]); }
  $path=base_path('.env'); if(!file_exists($path)&&!copy(base_path('.env.example'),$path)) return back()->withErrors(['install'=>__('Could not create .env. Check folder permissions.')]);
  $env=file_get_contents($path);
  $baseUrl=rtrim($request->getSchemeAndHttpHost().$request->getBaseUrl(),'/');
  $values=['APP_NAME'=>'Bedahe','APP_ENV'=>'local','APP_DEBUG'=>'false','APP_URL'=>$baseUrl,'APP_KEY'=>'base64:'.base64_encode(random_bytes(32)),'APP_LOCALE'=>$d['locale'],'APP_FALLBACK_LOCALE'=>$d['locale']==='fa'?'en':'fa','BEDAHE_INSTALLED'=>'false','DB_CONNECTION'=>'mysql','DB_HOST'=>$d['db_host'],'DB_PORT'=>(string)$d['db_port'],'DB_DATABASE'=>$d['db_name'],'DB_USERNAME'=>$d['db_username'],'DB_PASSWORD'=>$d['db_password']??''];
  foreach($values as $k=>$v){$line=$k.'="' . addcslashes($v, chr(92).'"') . '"'; if(preg_match('/^' . preg_quote($k, '/') . '=.*/m', $env)) $env=preg_replace('/^' . preg_quote($k, '/') . '=.*/m', $line, $env); else $env.=PHP_EOL.$line;}
  if(file_put_contents($path,$env,LOCK_EX)===false) return back()->withErrors(['install'=>__('Could not save environment configuration.')]);
  try {
   config(['app.key'=>$values['APP_KEY'],'app.locale'=>$d['locale'],'database.default'=>'mysql','database.connections.mysql.host'=>$d['db_host'],'database.connections.mysql.port'=>$d['db_port'],'database.connections.mysql.database'=>$d['db_name'],'database.connections.mysql.username'=>$d['db_username'],'database.connections.mysql.password'=>$d['db_password']??'']);
   DB::purge('mysql'); DB::connection('mysql')->getPdo(); Artisan::call('migrate',['--force'=>true]);
   User::create(['name'=>$d['admin_name'],'email'=>$d['admin_email'],'password'=>Hash::make($d['admin_password']),'role'=>'admin','locale'=>$d['locale']]);
   $env=preg_replace('/^BEDAHE_INSTALLED=.*/m','BEDAHE_INSTALLED="true"',file_get_contents($path)); file_put_contents($path,$env,LOCK_EX);
   file_put_contents(storage_path('framework/bedahe-installed.lock'),now()->toIso8601String(),LOCK_EX);
   return to_route('login')->with('status',__('Installation completed. Sign in with your administrator account.'));
  } catch(Throwable $e){Log::error('Bedahe installer failed',['exception'=>$e->getMessage()]); return back()->withInput()->withErrors(['install'=>__('Installation failed. Check database permissions and storage/logs/laravel.log.')]);}
 }
}
