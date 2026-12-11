@extends('layouts.base')
@section('title',__('Installation'))
@section('content')
<div class="eyebrow">WELCOME TO THE SHOW</div><h1>{{ __('Welcome to Bedahe') }}</h1><p>{{ app()->getLocale()==='fa'?'برای شروع، پیش‌نیازها را بررسی و اتصال دیتابیس و حساب مدیر را تنظیم کنید.':'Check server requirements, connect your database, and create the first administrator.' }}</p>
<div class="section">{{ __('Check requirements') }}</div><div class="checks">@foreach($checks as $name=>$passed)<div class="check"><span>{{ $name }}</span><strong class="{{ $passed?'ok':'bad' }}">{{ $passed?'PASS':'FAIL' }}</strong></div>@endforeach</div>
@if($errors->any())<div class="alert">{{ $errors->first() }}</div>@endif
<form method="post" action="{{ route('install.run') }}">@csrf<input type="hidden" name="locale" value="{{ app()->getLocale() }}">
<div class="section">{{ __('Database settings') }}</div><div class="grid">
<div class="field"><label>{{ __('Database host') }}</label><input name="db_host" value="{{ old('db_host','127.0.0.1') }}" required></div>
<div class="field"><label>{{ __('Database port') }}</label><input name="db_port" type="number" value="{{ old('db_port','3306') }}" required></div>
<div class="field"><label>{{ __('Database name') }}</label><input name="db_name" value="{{ old('db_name','bedahe') }}" required></div>
<div class="field"><label>{{ __('Database username') }}</label><input name="db_username" value="{{ old('db_username','root') }}" required></div>
<div class="field full"><label>{{ __('Database password') }}</label><input type="password" name="db_password" autocomplete="new-password"></div></div>
<div class="section">{{ __('Administrator account') }}</div><div class="grid">
<div class="field"><label>{{ __('Admin name') }}</label><input name="admin_name" value="{{ old('admin_name') }}" required></div>
<div class="field"><label>{{ __('Admin email') }}</label><input type="email" name="admin_email" value="{{ old('admin_email') }}" required></div>
<div class="field"><label>{{ __('Admin password') }}</label><input type="password" name="admin_password" minlength="12" required autocomplete="new-password"></div>
<div class="field"><label>{{ __('Confirm password') }}</label><input type="password" name="admin_password_confirmation" minlength="12" required autocomplete="new-password"></div></div>
<p class="muted">{{ app()->getLocale()==='fa'?'ابتدا دیتابیس bedahe را در phpMyAdmin بسازید. رمز مدیر حداقل ۱۲ کاراکتر باشد.':'Create the bedahe database in phpMyAdmin first. Admin password must be at least 12 characters.' }}</p><button class="primary" type="submit">{{ __('Install') }} →</button></form>
@endsection