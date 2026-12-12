@extends('layouts.base')
@section('title','Bedahe')
@section('content')<div class="eyebrow">BEDAHE CONTROL</div><h1>{{ Auth::user()->role==='admin'?'پیشخوان مدیریت':'حساب خریدار' }}</h1><p>{{ Auth::user()->name }}</p>@if($users!==null)<div class="checks"><div class="check">Users <strong>{{ $users }}</strong></div><div class="check">Installation <strong class="ok">READY</strong></div></div>@endif<form method="post" action="{{ route('logout') }}">@csrf<button>{{ app()->getLocale()==='fa'?'خروج':'Log out' }}</button></form>@endsection
