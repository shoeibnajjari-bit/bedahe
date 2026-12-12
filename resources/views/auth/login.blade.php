@extends('layouts.base')
@section('title',__('Login'))
@section('content')<div class="eyebrow">MEMBER ACCESS</div><h1>{{ __('Login') }}</h1>
@if(session('status'))<div class="alert">{{ session('status') }}</div>@endif
@if($errors->any())<div class="alert">{{ $errors->first() }}</div>@endif
<form method="post" action="{{ route('login.submit') }}">@csrf<div class="field"><label>{{ __('Admin email') }}</label><input type="email" name="email" required autocomplete="username"></div><div class="field"><label>{{ __('Admin password') }}</label><input type="password" name="password" required autocomplete="current-password"></div><button class="primary">{{ __('Login') }}</button></form>@endsection
