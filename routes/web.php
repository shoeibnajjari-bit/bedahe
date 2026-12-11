<?php
use App\Http\Controllers\InstallerController;
use App\Http\Middleware\SetLocale;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
Route::middleware(SetLocale::class)->group(function(){
 Route::get('/install',[InstallerController::class,'show'])->name('install');
 Route::post('/install',[InstallerController::class,'install'])->name('install.run');
 Route::get('/language/{locale}',function(string $locale,Request $request){abort_unless(in_array($locale,['fa','en'],true),404);$request->session()->put('locale',$locale);return back();})->name('language');
 Route::get('/login',fn()=>view('auth.login'))->name('login');
 Route::post('/login',function(Request $request){$c=$request->validate(['email'=>'required|email','password'=>'required|string']);if(Auth::attempt($c,$request->boolean('remember'))){$request->session()->regenerate();return redirect()->intended(Auth::user()->role==='admin'?'/admin':'/account');}return back()->withErrors(['email'=>__('These credentials do not match our records.')])->onlyInput('email');});
 Route::post('/logout',function(Request $request){Auth::logout();$request->session()->invalidate();$request->session()->regenerateToken();return redirect('/login');})->name('logout');
 Route::middleware('auth')->group(function(){
  Route::get('/admin',function(){abort_unless(Auth::user()->role==='admin',403);return view('dashboard',['users'=>User::count()]);});
  Route::get('/account',fn()=>view('dashboard',['users'=>null]));
 });
 Route::get('/',function(){if(file_exists(storage_path('framework/bedahe-installed.lock'))&&file_exists(base_path('index.html')))return response()->file(base_path('index.html'));return redirect('/install');});
});