<?php
use App\Http\Controllers\InstallerController;
use App\Http\Middleware\SetLocale;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

Route::middleware(SetLocale::class)->group(function () {
    Route::get('/install', [InstallerController::class, 'show'])->name('install');
    Route::post('/install', [InstallerController::class, 'install'])->name('install.run');

    Route::get('/language/{locale}', function (string $locale, Request $request) {
        abort_unless(in_array($locale, ['fa', 'en'], true), 404);
        $request->session()->put('locale', $locale);
        return back();
    })->name('language');

    Route::get('/login', fn () => view('auth.login'))->name('login');
    Route::post('/login', function (Request $request) {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            $request->session()->regenerate();
            $destination = Auth::user()->role === 'admin' ? route('admin') : route('account');
            return redirect()->intended($destination);
        }

        return back()
            ->withErrors(['email' => __('These credentials do not match our records.')])
            ->onlyInput('email');
    })->name('login.submit');

    Route::post('/logout', function (Request $request) {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return to_route('login');
    })->name('logout');

    Route::middleware('auth')->group(function () {
        Route::get('/admin', function () {
            abort_unless(Auth::user()->role === 'admin', 403);
            return view('dashboard', ['users' => User::count()]);
        })->name('admin');

        Route::get('/account', fn () => view('dashboard', ['users' => null]))->name('account');
    });

    Route::get('/', function () {
        if (file_exists(storage_path('framework/bedahe-installed.lock')) && file_exists(base_path('index.html'))) {
            return response()->file(base_path('index.html'));
        }

        return to_route('install');
    })->name('home');
});
