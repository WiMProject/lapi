<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Report;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function index(Request $request): Response
    {
        $reports = Report::query()
            ->with('reporter:id,name,email', 'handler:id,name')
            ->when($request->string('status')->toString(), fn ($q, $s) => $q->where('status', $s))
            ->latest()
            ->paginate(20);

        return Inertia::render('admin/reports/index', [
            'reports' => $reports,
            'filters' => ['status' => $request->string('status')->toString()],
        ]);
    }

    public function update(Request $request, Report $report): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['open', 'resolved', 'dismissed'])],
            'resolution_notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $report->status = $data['status'];
        $report->handled_by = $request->user()->id;
        $report->handled_at = now();
        $report->resolution_notes = $data['resolution_notes'] ?? null;
        $report->save();

        return back()->with('success', 'Report updated.');
    }
}
