<?php

namespace App\Http\Controllers;

use App\Models\Report;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'reportable_type' => ['required', 'string', 'in:story,comment,user'],
            'reportable_id' => ['required', 'integer'],
            'reason' => ['required', 'string', 'max:50'],
            'description' => ['nullable', 'string', 'max:2000'],
        ]);

        $typeMap = [
            'story' => 'App\\Models\\Story',
            'comment' => 'App\\Models\\Comment',
            'user' => 'App\\Models\\User',
        ];

        Report::create([
            'reporter_id' => $request->user()->id,
            'reportable_type' => $typeMap[$data['reportable_type']],
            'reportable_id' => $data['reportable_id'],
            'reason' => $data['reason'],
            'description' => $data['description'] ?? null,
            'status' => 'open',
        ]);

        return back()->with('success', 'Report submitted.');
    }
}
