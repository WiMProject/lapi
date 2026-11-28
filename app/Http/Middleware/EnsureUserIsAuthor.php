<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAuthor
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user || ! $user->isAuthor()) {
            abort(403, 'You do not have permission to access this area.');
        }

        if (! $user->isActive()) {
            abort(403, 'Your account is not active.');
        }

        return $next($request);
    }
}
