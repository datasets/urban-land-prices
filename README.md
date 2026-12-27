Annual FHFA estimates of land underneath single-family homes for 561 US metropolitan and micropolitan areas plus 23 state-level groups labelled “Non-CBSA”, 2012–2022, with a national series for context. This is a residential land dataset, with incomplete geographic coverage; it does not measure all urban land or vacant land transactions.

This product uses FHFA data but is neither endorsed nor certified by FHFA.

## What stands out

San Jose had the most valuable land under its homes in 2022: about $1.5 million for a standardized quarter-acre lot, with San Francisco and Honolulu next, against the national figure of $216,000. Land values more than quadrupled between 2012 and 2022 in eight areas, most of all in Jackson, Wyoming (five times), followed by Stockton, Bend and Boise. In the covered national sample, the estimated value of a standardized quarter-acre residential lot rose from about $99,000 in 2012 to $216,000 in 2022—more than doubling in nominal dollars. No inflation adjustment is applied; exact values are in the data. These are sample-based estimates, not a census of every US property.

## Data and units

- `data/cbsa-land-prices.csv`: 6,424 annual observations, keyed by five-character `cbsa_code` and `year`.
- `data/national-land-prices.csv`: 11 annual observations, keyed by `year`.
- `land_value_standardized_quarter_acre_usd`: average land value adjusted to a quarter-acre lot, in nominal US dollars.
- `land_value_as_is_usd_per_acre`: average land value per acre at actual property characteristics, in nominal US dollars per acre. It is a different measure from the standardized lot value; multiplying the latter by four does not reproduce it.
- `land_share`: aggregate as-is land value divided by aggregate as-is property value, expressed as a fraction.
- `property_value_standardized_usd`: average property value standardized to a 2,000-square-foot house, effective age 15 years, on a quarter-acre lot, in nominal US dollars.
- `property_value_as_is_usd`: average property value at actual property characteristics, in nominal US dollars.

Missing source cells remain empty CSV cells. The source code column includes both CBSA identifiers and numeric state codes for the 23 Non-CBSA groups. Codes are padded to five characters in the CSV; `00001`, for example, identifies the source’s Non-CBSA Alabama group, not a CBSA. These groups do not imply complete coverage of every non-CBSA county. Each represented geography has all 11 years; missing geographies are not filled. The chart shows the ten metropolitan and micropolitan areas with the highest standardized lot values in 2022, among those covered.

## Source and licence

Source: [FHFA Working Paper 19-01 and downloadable data](https://www.fhfa.gov/research/papers/wp1901), by Morris A. Davis, William D. Larson, Stephen D. Oliner and Jessica Shui. The archived [workbook](https://www.fhfa.gov/document/land-prices_2024_20_june.xlsx) is version 4.0, June 2024, retrieved 10 December 2026. Its `Readme` worksheet is the governing description for this version. Citation: Davis, Larson, Oliner and Shui (2021), “The price of residential land for counties, ZIP codes, and census tracts in the United States,” Journal of Monetary Economics 118, 413–431.

The metadata records `US-PD` for these FHFA-published statistical estimates under section 10 of the [FHFA Website Privacy Policy](https://www.fhfa.gov/about/fhfa-policies/website-privacy-policy). The policy generally allows copying and distribution of federal-agency-produced information and excludes protected third-party material, seals and trademarks. This package republishes the released aggregate statistics; it makes no claim to rights in the underlying proprietary appraisal or assessor records, the authors' paper, or FHFA marks. The policy also requires the visible non-endorsement notice above. No CC0 or other open licence grant is inferred.

## Method and coverage

The source uses appraisals of single-family homes with effective age 15 years or less, with filters for outliers and apparent anchoring to assessed values. It spatially interpolates estimates to single-family parcels in the CoreLogic assessor file. The standardized land measure adjusts for lot size; it is not a comprehensive adjustment for every dimension of land quality. Annual values are nominal.

CBSA estimates aggregate component counties using single-family housing stock weights from the 2013–2017 five-year American Community Survey. Land shares are ratios of aggregate land and property values, rather than averages of individual shares. CBSA boundaries are from March 2020. Both CBSA and national estimates exclude housing in counties outside the source dataset; dense multifamily areas and sparsely observed areas may be poorly covered. These experimental research estimates can change with methods and data revisions.

Only the `Panel CBSAs` and `Panel Nation` worksheets are republished here. Tract, ZIP, county and state panels, pooled cross-sections and regression parameters remain in the archived workbook. The older [FHFA FAQ](https://www.fhfa.gov/document/faqs-land-10-28-20.pdf) helps explain the method, but its pooled-data base year predates this workbook; this package contains annual data only.

## Reproduce and upkeep

This is a frozen snapshot retrieved on 10 December 2026, covering 2012–2022. It does not update automatically.

With Node.js 22.18 or later, run:

```sh
npm ci
node build.ts
node scripts/validate-datapackage.mjs .
```

The build is offline: it verifies archived source bytes against `archive/manifest.json`, reads the two named worksheets, validates headers, numeric values, balanced annual coverage and unique keys, then writes deterministic CSVs. Source precision is preserved. Raw snapshots, hashes and build dependencies are committed for audit but excluded from the DataHub page by `config.json`.
