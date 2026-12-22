<?php

namespace App\Http\Responses;

use Illuminate\Support\Facades\Auth;
use Laravel\Fortify\Contracts\RegisterResponse;
use Symfony\Component\HttpFoundation\Response;

class PendingRegistrationResponse implements RegisterResponse
{
    public function toResponse($request): Response
    {
        Auth::guard(config('fortify.guard'))->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        $message = 'Your account has been created and is awaiting approval.';

        return $request->wantsJson()
            ? response()->json(['message' => $message], 201)
            : redirect()->route('login')->with('status', $message);
    }
}
