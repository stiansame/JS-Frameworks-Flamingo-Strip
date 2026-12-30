# Production test results

## Test method

On 28 December 2026, I tested the [homepage](https://flamingo-strip-js-frameworks.netlify.app/), the [Vanilla Perfume product page](https://flamingo-strip-js-frameworks.netlify.app/product/109566af-c5c2-4f87-86cb-76f36fb8d378) and the [contact page](https://flamingo-strip-js-frameworks.netlify.app/contact) in Strip mode using Chrome with mobile and desktop emulation.

The table shows the median of three Lighthouse and axe-core runs for each metric, page and device profile. WAVE ran once per page and profile. The Nu HTML Checker validated two snapshots separately, each once per page and profile. The first contained the HTML returned by the production server. The second captured the rendered DOM after React loaded the page.

## Results overview

Lighthouse scores are out of 100 and WAVE AIM scores are out of 10. All other values are counts. The axe-core manual review row counts rules requiring human assessment. Automated checks alone cannot establish WCAG conformance.

| Testing tool | Metric          | Home Mobile | Home Desktop | Product Mobile | Product Desktop | Contact Mobile | Contact Desktop |
| ------------ | --------------- | ----------: | -----------: | -------------: | --------------: | -------------: | --------------: |
| Lighthouse   | Performance     |         100 |          100 |            100 |             100 |            100 |             100 |
|              | Accessibility   |         100 |          100 |            100 |             100 |            100 |             100 |
|              | Best Practices  |         100 |          100 |            100 |             100 |            100 |             100 |
|              | SEO             |         100 |          100 |            100 |             100 |            100 |             100 |
| WAVE         | AIM Score       |         9.6 |          9.6 |             10 |              10 |             10 |              10 |
|              | Errors          |           0 |            0 |              0 |               0 |              0 |               0 |
|              | Contrast Errors |           0 |            0 |              0 |               0 |              0 |               0 |
| axe-core     | Violations      |           0 |            0 |              0 |               0 |              0 |               0 |
|              | Passed rules    |          46 |           46 |             40 |              41 |             40 |              45 |
|              | Manual review   |           1 |            1 |              2 |               2 |              0 |               0 |
