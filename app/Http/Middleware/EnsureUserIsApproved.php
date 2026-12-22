<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsApproved
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user === null || $user->status === 'approved') {
            return $next($request);
        }

        $status = $user->status;

        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        $message = $status === 'pending'
            ? 'Your account is awaiting approval.'
            : 'Your account has been rejected.';

        return to_route('login')->with('status', $message);
    }
}
