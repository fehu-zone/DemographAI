
import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test('analyze country flow', async ({ page }) => {
    const reportPath = path.resolve(__dirname, '../../tests/artifacts/reports/test_output.txt');
    const now = new Date().toLocaleString('tr-TR');
    let report = `PERFORMANCE REPORT\n------------------\nDate: ${now} \n\n`;

    // 1. Homepage Load
    const startHome = Date.now();
    await page.goto('/');
    const homeDuration = (Date.now() - startHome) / 1000;

    // Benchmark: 2.0s (Dev Mode)
    const homeStatus = homeDuration < 2.0 ? "OK" : "SLOW (Dev Mode?)";
    report += `1. Homepage Load\n   Time: ${homeDuration.toFixed(2)} s(Expected: <2.00s) - ${homeStatus} \n\n`;

    // 2. Open Country Selector
    const countrySelectorTrigger = page.getByRole('button', { name: /Select a Country/i });
    await countrySelectorTrigger.click();

    // 3. Search for a country (e.g., Turkey)
    const searchInput = page.getByPlaceholder('Search country...');
    await searchInput.fill('Turkey');
    await searchInput.press('Enter');

    // 4. Select the country from the list
    const turkeyOption = page.getByRole('button', { name: 'Turkey' }).first();
    await turkeyOption.click();

    // 5. Verify analyze button appears
    const analyzeButton = page.getByRole('button', { name: /ANALYZE/i });
    await expect(analyzeButton).toBeVisible();

    // Start measuring Analysis Flow
    const startAnalysis = Date.now();
    await analyzeButton.click();

    // 6. Verify navigation to the analysis page
    await expect(page).toHaveURL(/\/analysis\/TR/, { timeout: 15000 });

    // 7. Verify page structure (Tabs are stable events)
    await expect(page.getByRole('button', { name: 'Demographics' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Change Country' })).toBeVisible();

    // 8. Verify content loading
    await expect(page.getByText('Demographic')).toBeVisible({ timeout: 30000 });

    const analysisDuration = (Date.now() - startAnalysis) / 1000;

    // Benchmark: 5.0s (Dev compilation mostly)
    const analysisStatus = analysisDuration < 5.0 ? "OK" : "SLOW (Re-compilation?)";
    report += `2. Analysis Workflow\n   Time: ${analysisDuration.toFixed(2)} s(Expected: <5.00s) - ${analysisStatus} \n`;

    // Write report
    fs.writeFileSync(reportPath, report);
});
