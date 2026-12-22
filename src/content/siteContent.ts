export const diagnostics = [
  { title: 'Free Catalog Health Check for your online store.', intro: 'Get one score for your product catalog and a ranked list of what to fix first, delivered by email.', code: 'CAT', csv: true, rules: ['Missing titles', 'Missing descriptions', 'Missing images', 'Duplicate SKUs', 'Missing GTIN or MPN', 'Empty categories', 'Short descriptions', 'Broken image links', 'Missing brands'], finding: 'Incomplete product records', fix: 'Fill required fields before publishing.' },
  { title: 'Free Pricing Health Check.', intro: 'Find missing prices, sale price inconsistencies, and outliers before they create checkout or margin problems.', code: 'PRC', csv: true, rules: ['Missing price', 'Zero price', 'Invalid currency', 'Compare-at below sale price', 'Price outliers', 'Inconsistent rounding', 'Margin with supplied costs', 'MAP with supplied thresholds'], finding: 'Compare-at prices below sale prices', fix: 'Correct the price pair before publishing.' },
  { title: 'Free Attribute & Variant Consistency Check.', intro: 'Find the sizes, colors, units, and option combinations that don’t match across your product catalog.', code: 'ATR', csv: true, rules: ['Mixed units', 'Inconsistent size labels', 'Orphan variants', 'Missing option values', 'Empty filters', 'Duplicate combinations', 'Variant image mismatch', 'Conflicting color labels'], finding: 'Variants using several labels for the same size', fix: 'Map source values to a shared size vocabulary.' },
  { title: 'Free Product SEO Check.', intro: 'See how search engines read your public product pages and which visible issues are worth fixing first.', code: 'SEO', csv: false, rules: ['Missing page titles', 'Duplicate page titles', 'Missing meta descriptions', 'Missing image alt text', 'Product structured data', 'Thin product copy', 'Canonical conflicts', 'Offer and availability markup'], finding: 'Product pages missing readable offer markup', fix: 'Align visible product details with the structured data.' },
  { title: 'Free Stock Status Snapshot.', intro: 'See which sampled products are live but unavailable and where storefront stock signals disagree.', code: 'INV', csv: false, rules: ['Live products with zero stock', 'All variants unavailable', 'Availability markup mismatch', 'Backorder indicators', 'Missing availability', 'Hidden in-stock products where detectable', 'Conflicting channel status where supplied'], finding: 'Storefront availability and product markup disagree', fix: 'Match the visible status to the current stock signal.' },
]

export const serviceDetails = [
  ['Product data enrichment & attribute management', 'Create complete, consistent product fields that power filters and help shoppers compare.', 'Empty filters|Thin descriptions|Mixed units|Missing specifications', 'Attribute vocabulary|Unit normalization|Supplier spec mapping|Variant validation', 2],
  ['Ecommerce pricing & MAP management', 'Organize supplier prices, landed costs, and brand MAP policies so updates can be checked before publishing.', 'Weekly spreadsheets|Unexpected price changes|Brand policy warnings|Margin surprises', 'Supplier price intake|Compare-at validation|Margin review with costs|MAP monitoring with supplied policies', 1],
  ['Ecommerce inventory & stock sync services', 'Reconcile supplier and warehouse inventory so storefront availability reflects what you can actually sell.', 'Overselling|Stale availability|Conflicting suppliers|Unavailable variants', 'SKU alignment|Supplier precedence|Availability mapping|Exception monitoring', 4],
  ['Product image editing & media management', 'Put the right image on the right SKU, with consistent media across variants and channels.', 'Wrong variant image|Broken links|Uneven backgrounds|Unorganized supplier media', 'SKU-to-image mapping|File cleanup|Alt text|Bulk image validation', 0],
  ['Product feed & marketplace listing management', 'Build and maintain channel-ready product feeds using the requirements of each sales channel.', 'Feed disapprovals|Missing GTINs|Rejected listings|Conflicting channel values', 'Field mapping|Category requirements|Feed validation|Disapproval triage', 3],
  ['Ecommerce data automation & integrations', 'Build predictable ways to move product data between supplier feeds, stores, and channels.', 'Repeated copy-paste|Supplier CSVs by email|Unowned imports|Silent update failures', 'Source intake|Transform rules|Scheduled workflows|Exception reporting', 0],
] as const

export const industryDetails = [
  ['Auto parts catalog & fitment data services', 'Reduce wrong-part returns by aligning vehicle applications, cross-references, and marketplace fields.', 'Vehicle coverage gaps|Mixed OEM and aftermarket IDs|Incorrect interchange records|Compatibility listing rejections', 'Year|Make|Model|Engine|Trim|Position|Brand|OEM number|MPN|Interchange|Warranty|ACES / PIES'],
  ['Supplement & health product data management', 'Keep product facts, pack variants, and expiry-related fields consistent across listings. We organize supplied data, not certify claims or compliance.', 'Missing ingredient panels|Variant confusion|Inconsistent count fields|Lot and expiry gaps', 'Serving size|Servings per pack|Ingredients|Allergens|Dietary tags|Count|Flavor|Form|Lot|Expiry|UPC|Brand'],
  ['Fashion & apparel product data services', 'Keep size charts, color options, and variant images aligned through seasonal catalog updates.', 'Inconsistent sizing|Wrong color images|Duplicate option combinations|Seasonal upload backlog', 'Size|Size system|Color|Color family|Fit|Material|Care|Department|Season|Style code|Pattern|Image'],
  ['Home & furniture product data services', 'Turn vendor spec sheets into reliable dimensions, finishes, and delivery attributes customers can compare.', 'Missing dimensions|Incorrect finish options|Freight class gaps|Details buried in PDFs', 'Width|Depth|Height|Weight|Material|Finish|Assembly|Freight class|Room|Style|Carton size|Care'],
] as const

export const platformDetails = [
  ['Shopify product data & catalog management', 'Product CSV imports, metafields, collections, and variant option structure.', 'CSV import errors|Unstructured metafields|Collection rule gaps|Variant naming drift'],
  ['WooCommerce product data & catalog management', 'Attributes, variable products, and product imports in your WordPress store.', 'Global attribute gaps|Disconnected variations|Slow bulk imports|Plugin feed mapping'],
  ['BigCommerce catalog management services', 'Product options, custom fields, and catalog organization across storefronts.', 'Option set conflicts|Missing custom fields|Channel assignment gaps|Shared SKU inconsistencies'],
  ['Magento product data management services', 'Attribute sets, configurable products, store views, and import-ready catalogs.', 'Incomplete attribute sets|Unlinked child SKUs|Store view conflicts|Import validation failures'],
  ['Amazon listing & catalog data services', 'Category templates, variation families, and the data behind suppressed listings.', 'Flat-file errors|Wrong browse nodes|Suppressed offers|Broken variation families'],
  ['eBay & eBay Motors listing data services', 'Item specifics, compatibility tables, and bulk catalog revisions.', 'Missing item specifics|Incomplete compatibility tables|Bulk revision errors|Category drift'],
  ['Walmart Marketplace listing data services', 'Complete item spec templates and resolve common content issues with listings.', 'Missing item specs|Unpublished items|Variant group issues|Image requirements'],
  ['Google Shopping feed management', 'Align feed identifiers, prices, and availability with visible product pages.', 'Feed disapprovals|Invalid GTINs|Price mismatch|Availability mismatch'],
] as const

export const tireTopics = [
  ['fitment-data', 'ACES & PIES fitment data services', 'Align vehicle applications and product specifications so shoppers can choose compatible parts.', 'Vehicle application coverage|Part number mapping|Fitment exception review|Compatibility feed validation'],
  ['map-pricing', 'Tire & wheel MAP pricing monitoring', 'Compare available prices against the brand policies and thresholds you provide.', 'Supplier price intake|Brand policy mapping|Exception reporting|Channel review'],
  ['freight-tax', 'Tire & wheel freight and tax data', 'Clean up the product data your checkout uses to quote parcel and LTL delivery.', 'Package dimensions|Shipping weight|Freight class|Checkout field mapping'],
  ['fitment-chatbot', 'Tire & wheel fitment chatbot', 'Try the vehicle lookup demo on this page: factory tire sizes, bolt patterns, and plus-size checks, the way shoppers ask.', 'Year and model|Application data|Fitment lookup|Vehicle-specific results'],
  ['wheel-visualizer', 'Wheel visualizer for online stores', 'Pick a tire size, fitment level, and wheel, and see it on the vehicle. It’s the experience we build for tire and wheel stores.', 'Vehicle selection|Wheel photography|Product identifiers|Storefront experience'],
] as const

export const articles = [
  { slug: 'catalog-cleanup-checklist', title: 'A product catalog cleanup checklist', topic: 'Catalog', industry: 'All industries', platform: 'Any platform', check: 0, summary: 'Start with a sampled export and the fields buyers rely on. Resolve identifiers and incomplete records before doing a bulk import.', sections: [['Export a representative sample', 'Include parent and variant identifiers, product titles, categories, status and image URLs. Keep the original export for comparison.'], ['Identify recurring gaps', 'Group duplicate SKUs and missing fields by supplier or category. Fix common mapping errors at the source rather than patching each row separately.'], ['Test a controlled batch', 'Review product pages, filters and channel feeds after the import. Roll out the same rules only once the sample behaves as expected.']] },
  { slug: 'normalize-shopify-variants', title: 'How to keep Shopify variants consistent', topic: 'Attributes', industry: 'Fashion & Apparel', platform: 'Shopify', check: 2, summary: 'Use a shared vocabulary for option names and values. Compare product option combinations before changing SKUs or publishing mass edits.', sections: [['Inventory existing options', 'Export option names and values alongside parent handles and variant SKUs. Identify inconsistent inputs such as XL and X-Large.'], ['Choose approved values', 'Create a mapping by category and size system. Keep measurements separate from display labels.'], ['Verify the product page', 'Check selector values, variant images and filters for a small group of products before importing the full catalog.']] },
  { slug: 'fix-shopping-availability', title: 'Fix product availability mismatches in Google Shopping', topic: 'Inventory', industry: 'All industries', platform: 'Google Merchant Center', check: 4, summary: 'Check whether the feed, product page, and structured data report the same availability for the same variant.', sections: [['Compare the exact item', 'Use the channel item ID to trace the exact variant, not just the parent product.'], ['Check how values are translated', 'Confirm how inventory values, backorders and sellable quantity map to channel status.'], ['Recheck after syncing', 'Wait for the refreshed feed to process, then review disapproval diagnostics and the visible product page again.']] },
  { slug: 'spot-wheel-fitment-gaps', title: 'How to spot missing wheel fitment data', topic: 'Fitment', industry: 'Tires & Wheels', platform: 'Any platform', check: 0, summary: 'Look beyond year, make, and model. A useful wheel match also depends on the vehicle configuration and critical wheel dimensions.', sections: [['Review the application record', 'Check vehicle identifiers and submodel details where relevant. Keep exclusions separate from general model coverage.'], ['Check wheel specifications', 'Record bolt pattern, offset, center bore and load rating consistently. Do not assume a matching bolt pattern guarantees compatibility.'], ['Flag rather than guess', 'Send ambiguous matches back to your authoritative source before making them selectable in the storefront.']] },
]

export const glossary = [
  ['aces-pies', 'ACES & PIES', 'Aftermarket Catalog Exchange Standard describes vehicle applications; Product Information Exchange Standard describes product attributes and information.', 'Example: an ACES application maps a part to a vehicle; its associated PIES record supplies product details.'],
  ['gtin', 'GTIN', 'A Global Trade Item Number is a standardized identifier for a trade item.', 'Example: use the manufacturer-issued value for the exact sellable product and packaging level.'],
  ['map-pricing', 'MAP pricing', 'Minimum advertised price is the advertised price threshold defined by a brand policy.', 'Example: compare the public listing against the supplied policy, not an assumed universal minimum.'],
  ['variants', 'Product variants', 'Variants are purchasable versions of one product distinguished by options like size, color, or configuration.', 'Example: every size and color combination should map to the intended sellable SKU.'],
] as const

export const standard = [
  ['CAT', 'Catalog completeness', 'Product title|Description|Category|Brand|SKU|Product identifier|Category coverage|Duplicate identifiers|Product status|Required field coverage'],
  ['PRC', 'Pricing integrity', 'Regular price|Sale price|Currency|Compare-at relationship|Zero price|Rounding|Price outliers|Margin inputs|MAP inputs|Channel price parity'],
  ['ATR', 'Attributes & variants', 'Required attributes|Option values|Naming|Units|Parent reference|Unique combinations|Image association|Filter fields|Size system|Canonical values'],
  ['SEO', 'Search readiness', 'Page title|Meta description|Image alt text|Canonical|Indexability|Product markup|Offer markup|Content coverage|Duplicate titles|Visible data consistency'],
  ['INV', 'Inventory accuracy', 'Availability field|Quantity format|Stock status parity|Variant availability|Backorder state|Feed freshness|Channel stock parity|Source precedence|Live unavailable items|Hidden sellable items'],
  ['MED', 'Media quality', 'Primary image|Image URL validity|Unique hero images|Variant mapping|File format|Image dimensions|Naming|Asset consistency|Media completeness|Alt text coverage'],
] as const

export const diagnosticRuleCodes = [
  ['CAT-01','CAT-02','MED-01','CAT-08','CAT-06','CAT-07','SEO-08','MED-02','CAT-04'],
  ['PRC-01','PRC-05','PRC-03','PRC-04','PRC-07','PRC-06','PRC-08','PRC-09'],
  ['ATR-04','ATR-09','ATR-05','ATR-02','ATR-08','ATR-06','ATR-07','ATR-10'],
  ['SEO-01','SEO-09','SEO-02','SEO-03','SEO-06','SEO-08','SEO-04','SEO-07'],
  ['INV-09','INV-04','INV-03','INV-05','INV-01','INV-10','INV-07'],
]

export const standardMeasures = [
  'Check that each sampled product has a meaningful visible title.|Check that descriptions are present on sampled product records.|Check whether each relevant product has a category assignment.|Compare brand fields against the supplied brand names.|Check for an identifier on each sellable SKU record.|Look for a GTIN or MPN where an applicable source provides one.|Flag categories without an eligible product assignment.|Group duplicate identifiers and distinguish shared parent IDs from conflicting SKU IDs.|Compare product status with its expected publishing state.|Check required category fields against the agreed field list.',
  'Check that the regular price is present and numeric.|Compare sale prices with the corresponding regular offer.|Confirm the currency is valid and consistent across the offer.|Compare the compare-at value with the actual selling price.|Flag zero values for review rather than assuming they are always errors.|Review price precision against the currency and store rules.|Compare similar items within the agreed peer group and flag outliers.|Calculate margin only when the supplied cost is available and applicable.|Compare advertised prices with supplied brand thresholds and policy dates.|Compare the same offer across the supplied channel records.',
  'Check the required field list for the product category.|Look for missing values on options attached to sellable variants.|Compare equivalent attribute labels to the approved naming vocabulary.|Validate measurement units against the category’s unit rules.|Resolve each child record to its intended parent.|Check that each option combination occurs once within a product family.|Match the image to the exact color, finish, or option record.|Confirm the attributes used by storefront filters are populated.|Check that size labels belong to the correct measurement or regional system.|Compare alternate spellings and colors to approved normalized values.',
  'Check that sampled product pages have meaningful title elements.|Look for present and informative meta descriptions on sampled product URLs.|Identify missing descriptive alternatives on meaningful product images.|Compare canonical declarations with the intended product URL.|Check visible indexing directives without predicting search rankings.|Check for parseable Product markup on applicable public pages.|Compare Offer data with the corresponding visible product or variant.|Review whether visible copy covers the product details needed by a buyer.|Identify duplicate page titles across distinct product URLs.|Compare structured product data against visible storefront details.',
  'Check for a readable availability status.|Validate quantities where the source exposes a numeric stock field.|Compare visible availability with the related product markup.|Identify sampled products with no available variant.|Review backorder or preorder labels against the supplied fulfillment rules.|Check source timestamps where they are available.|Compare the same SKU and variant across supplied storefront and channel records.|Review conflicts against the agreed source-of-truth order.|Flag live listings with observable unavailable or zero-stock status.|Check for sellable stock hidden from expected channels where records support it.',
  'Check for a primary image on each sampled product.|Verify that product image URLs resolve to usable image files.|Inspect repeated hero images against products intended to have distinct photography.|Compare asset assignment to the correct variant ID.|Check format against storefront or channel requirements.|Compare image dimensions with the destination channel requirements.|Review asset names against the agreed SKU or media conventions.|Check media sets for inconsistent orientation, crop, or background where relevant.|Verify that the expected gallery or media assets are present.|Check product media for meaningful alternative text where applicable.',
]

type PageSpec = { record: [string, string, string]; scope?: string; pains?: string; faq: [string, string][] }
export const industrySpecs: PageSpec[] = [
  { record: ['Vehicle application row', '2018 Civic · engine and body unset', '2018 Civic · trim and engine from supplier fitment record'], faq: [
    ['Can you clean up year, make, and model data?', 'Yes. We map each application to the attributes in the source and flag missing trim, engine, or position data.'],
    ['What if two suppliers disagree on fitment?', 'We compare coverage and source dates, document the conflict, and hold the affected row for review.'],
    ['Can you work with OEM and aftermarket part numbers?', 'Yes. We keep manufacturer IDs distinct from cross-references rather than treating every interchange as equivalent.'],
    ['Can you format compatibility for eBay Motors?', 'Yes, where the source provides the mappings needed for the listing category.'],
    ['How do you handle ACES and PIES?', 'We reconcile vehicle application rows with product attributes and package data using the part identifiers in the supplied files.'],
  ] },
  { record: ['Supplement listing', 'Flavor: Berry · count missing · one shared serving size', 'Berry, 60 capsules · serving details from that SKU’s approved label'], faq: [
    ['Can you enter serving sizes from label files?', 'Yes. We transcribe from approved product labels or supplied records and flag unclear or conflicting values.'],
    ['How do you separate different flavors and pack sizes?', 'Each sellable option gets its own SKU, count, and variant data. Shared fields stay on the parent only when they really apply.'],
    ['Can you standardize allergen and ingredient fields?', 'We can normalize how supplied information is displayed without inferring missing allergens or ingredients.'],
    ['Can you organize lot and expiry data?', 'We can map supplied lot and expiry records to the corresponding product and inventory data.'],
    ['Do you certify product claims or marketplace compliance?', 'No. The seller owns claim and compliance approval. We help keep the approved data consistent across listings.'],
  ] },
  { record: ['Apparel size run', 'Blue / X-Large and navy / XL · one generic image', 'Navy / XL · one SKU · navy variant image'], faq: [
    ['Can you clean up XS, XL, and X-Large without losing sizes?', 'Yes. We agree on approved labels by brand and size system and keep actual measurements intact.'],
    ['Can each color show the right photo?', 'Yes. We map image sets to the corresponding color and test representative variants.'],
    ['Can you structure sizing for different regions?', 'We distinguish the original size system from display labels and keep conversions identifiable.'],
    ['How do you handle seasonal product drops?', 'We validate the new styles, sizes, colorways, and media in a sample before bulk publication.'],
    ['Will you preserve existing product and variant IDs?', 'Whenever possible. We plan ID or handle changes separately because they can affect feeds and links.'],
  ] },
  { record: ['Furniture specification', '48 × 20 × 32 · no units · finish shared across variants', '48 W × 20 D × 32 H in · finish mapped per SKU'], faq: [
    ['Can you extract dimensions from supplier PDFs?', 'Yes. We capture the labeled fields and flag unclear units or conflicting spec sheets.'],
    ['Do you separate product dimensions from carton dimensions?', 'Yes. One describes what the customer buys; the other is kept for packing and shipping.'],
    ['Can you map finishes and fabrics to the proper variant?', 'Yes. We match supplier codes, descriptions, and images at the variant level.'],
    ['How do you handle freight classes?', 'We capture verified class data and flag items without an approved value for the shipper to confirm.'],
    ['Can you clean up assembly information?', 'Yes. We structure supplied assembly attributes and attach the right documents to each sellable item.'],
  ] },
]

export const platformSpecs: PageSpec[] = [
  { record: ['Product metafield', 'Material in description text only', 'Material → defined product metafield → storefront filter'], scope: 'Stage product imports by handle and SKU|Define typed metafields|Map collection conditions|Validate option and image changes', faq: [
    ['Can you fix my product CSV without creating duplicates?', 'We check handles, SKUs, and option keys against a current export and test a small import first.'],
    ['Can you make metafields appear in filters?', 'We create or map the right metafield definitions and verify how your storefront filters use them.'],
    ['Will you change my existing product handles?', 'Only when agreed. Handle changes need a redirect and feed link review.'],
    ['Can you reorganize automated collections?', 'Yes. We review conditions, source attributes, and exclusions before changing rules.'],
    ['How do you handle products with many variants?', 'We review option combinations and confirm the limits and behavior of the store’s theme, apps, and sales channels.'],
  ] },
  { record: ['Variable product', 'Size entered as custom text on each listing', 'Global Size attribute · term mapped to each variation'], scope: 'Build global attributes and terms|Link parent and variation SKUs|Stage product CSV batches|Map fields to the feed plugin', faq: [
    ['Should I use global or product-specific attributes?', 'Global terms are useful for shared filters; one-off attributes can remain local when they don’t need reuse.'],
    ['Can you repair variations with missing parent products?', 'We match orphan rows using stable IDs and approved option combinations, then test the affected product pages.'],
    ['Do you work with existing feed plugins?', 'Yes. We review which plugin fields drive your listings before changing attributes.'],
    ['How do you reduce risk on a large import?', 'We back up the catalog export, test a small batch, and validate variations, stock, and pricing before expanding.'],
    ['Can you preserve categories and tags?', 'Yes. We agree on mapping and exclusions before moving products or changing term structure.'],
  ] },
  { record: ['Channel product record', 'Shared product without storefront channel assignment', 'SKU retained · channel assignments verified per storefront'], scope: 'Map variants and modifiers|Populate custom fields|Validate storefront channel assignment|Reconcile shared SKU attributes', faq: [
    ['What’s the difference between a variant and a modifier?', 'A variant represents a sellable combination; modifiers capture choices that don’t necessarily need their own inventory record.'],
    ['Can you manage more than one storefront?', 'Yes. We review what should be shared and what must stay specific to each storefront or channel.'],
    ['Can you update custom fields in bulk?', 'Yes. We match source fields to the intended custom fields and test where they display.'],
    ['Can you catch SKU conflicts across channels?', 'We compare linked records and flag unexpected changes to IDs, values, and assignments.'],
    ['Do you replace existing product URLs when importing?', 'Not by default. URL changes are scoped and verified separately.'],
  ] },
  { record: ['Configurable product', 'Child SKU lacks its size attribute value', 'Child linked to parent · size option selectable'], scope: 'Map product attribute sets|Rebuild configurable parent-child links|Check store-view overrides|Validate import samples', faq: [
    ['Can you clean up Magento attribute sets?', 'Yes. We map required and optional fields by product type and flag missing values before import.'],
    ['Can you fix configurable products with missing options?', 'We trace each child SKU and its configurable attributes back to the parent.'],
    ['Will imports overwrite store-view copy?', 'We check whether a value is global or a store-view override and scope imports accordingly.'],
    ['Can you troubleshoot rejected product CSV rows?', 'Yes. We review product types, attribute codes, required fields, and the exact validation messages.'],
    ['How do you verify the catalog after import?', 'We sample product pages and check selectors, visibility, prices, and configured channel behavior.'],
  ] },
  { record: ['Variation family', 'Color and pack count mixed in incompatible theme', 'Category-allowed theme with a separate SKU for each child'], scope: 'Map approved category templates|Structure variation families|Repair missing listing attributes|Triage feed error and suppression reports', faq: [
    ['Can you help with suppressed listings?', 'We review item-level messages and source data to identify the fields or assets that need correction.'],
    ['Can you build or repair parent-child variations?', 'Yes, when the category supports the intended variation theme.'],
    ['Do you supply GTINs or apply for exemptions?', 'We use approved identifiers and document missing ones. The seller owns exemption requests and identifier sourcing.'],
    ['Can you work with Seller Central templates?', 'Yes. We use the applicable category template and review the upload processing report.'],
    ['Will a corrected feed guarantee approval?', 'No. Amazon controls acceptance; we verify data against its requirements and flag unresolved issues.'],
  ] },
  { record: ['Parts listing', 'Vehicle fitment buried in description', 'Structured compatibility plus category item specifics'], scope: 'Populate required item specifics|Map eligible vehicle compatibility|Validate bulk revisions|Check category-specific fields', faq: [
    ['How do you add compatibility to an eBay Motors listing?', 'We map the available application data to structured compatibility for the listing category.'],
    ['Can you fill missing item specifics in bulk?', 'Yes. We use the category-specific requirements and avoid guessing values that aren’t present in the source.'],
    ['Can you update existing listings without relisting?', 'We confirm which changes are eligible for revision and flag anything that would require a different action.'],
    ['What if the category is wrong?', 'We check the category and its required fields before planning the revision.'],
    ['Can you manage non-automotive listings too?', 'Yes. We focus on item specifics, images, and required fields for the applicable category.'],
  ] },
  { record: ['Item spec template', 'Variant group ID missing from two color SKUs', 'Shared group ID · approved color values per SKU'], scope: 'Complete category item specifications|Map variant group data|Audit image and content fields|Investigate unpublished item reasons', faq: [
    ['Can you fix unpublished items?', 'We review the marketplace reason and work on the underlying fields, images, or identifiers that can be corrected.'],
    ['Can you fill out Walmart item spec templates?', 'Yes. We map your source fields to the current category template and validate the required values.'],
    ['How do you group product variants?', 'We align the group ID and supported variation attributes for each member SKU.'],
    ['Can you improve listing content scores?', 'We address missing or inconsistent content identified in the listing tools. The marketplace determines the score.'],
    ['What if my images don’t meet channel requirements?', 'We flag which images fail the published specifications and match approved replacements to their SKUs.'],
  ] },
  { record: ['Shopping feed offer', 'Feed says in stock · product variant says sold out', 'Feed, landing page, and offer markup agree on availability'], scope: 'Match feed offers to exact variants|Validate GTINs and item IDs|Reconcile availability and price|Triage Merchant Center diagnostics', faq: [
    ['Why does Google flag a price mismatch?', 'Common causes include stale feeds, incorrect variant URLs, or disagreement between the visible price and offer markup.'],
    ['Can you fix availability disapprovals?', 'We trace the same item ID across the feed, destination page, and structured data to find the conflict.'],
    ['What if an item doesn’t have a GTIN?', 'We check the identifier rules for that item and avoid inventing an identifier.'],
    ['Can you work with my existing feed app?', 'Yes. We identify where the app sets each field and make changes at the agreed source.'],
    ['When will disapprovals clear?', 'Changes need to be reprocessed by Google. We verify the refresh and review anything still flagged afterward.'],
  ] },
]

export const tireSpecs: PageSpec[] = [
  { record: ['ACES + PIES record', 'Part appears to fit all trims · bolt pattern missing', 'ACES includes verified application and exclusions · PIES supplies bolt pattern'], pains: 'Shoppers see wrong-fit results|A supplier file omits trim exclusions|Part numbers don’t line up across sources|Marketplace compatibility rows get rejected', scope: 'Normalize vehicle application rows|Connect part IDs to product specifications|Capture fitment exclusions|Validate compatibility exports', faq: [
    ['What’s the difference between ACES and PIES?', 'ACES expresses applications; PIES records product information such as dimensions and attributes. The part identifier ties them together.'],
    ['Does a matching bolt pattern mean a wheel fits?', 'No. Offset, bore, clearance, load, and vehicle configuration can also matter.'],
    ['Can you carry over trim exclusions?', 'Yes. We map supported exclusions explicitly instead of assuming every trim fits.'],
    ['How do you resolve conflicting supplier data?', 'We document the conflict and prioritize agreed authoritative records. Ambiguous rows stay flagged.'],
    ['Can you prepare a marketplace export?', 'Yes. We map verified applications to the format and category rules the channel accepts.'],
  ] },
  { record: ['Advertised price record', 'Brand threshold missing from promotion review', 'Advertised price compared against the supplied effective MAP policy'], pains: 'Brand warnings arrive after a price update|Supplier files disagree on advertised price|Promotion dates aren’t tracked|Channel exceptions get missed', scope: 'Map supplied brand policies|Track effective dates|Compare advertised channel prices|Report exceptions for owner review', faq: [
    ['Do you set my selling prices?', 'No. We help compare advertised prices against supplied policies; the seller decides prices and actions.'],
    ['Can you track temporary MAP exceptions?', 'Yes. We record policy dates and documented promotions where supplied.'],
    ['Do you monitor marketplace prices too?', 'We can scope the available marketplace listing data with the retailer.'],
    ['How do you handle a missing brand policy?', 'We mark the product as not assessed until the retailer provides the applicable policy.'],
    ['Does your monitoring replace legal advice?', 'No. We organize and compare data; advice on the policy itself belongs with the appropriate adviser.'],
  ] },
  { record: ['Shipping record', 'Product weight used for shipping · no carton details', 'Packaged weight and dimensions stored separately; freight class uses the approved source'], pains: 'Quotes use product instead of packed weight|Carton sizes are missing|LTL and parcel fields get mixed|Checkout receives inconsistent shipping categories', scope: 'Map packaged dimensions and weight|Separate parcel and LTL inputs|Capture approved freight classes|Map data into checkout and tax fields', faq: [
    ['Why separate package and product dimensions?', 'Carriers use packed values for rating. Product dimensions are still useful to the customer.'],
    ['Do you decide the freight class?', 'We map verified freight-class values and raise uncertain cases for carrier or shipper confirmation.'],
    ['Can you support both parcel and LTL products?', 'Yes. We keep each method’s required fields separate so they can be used by the appropriate checkout rules.'],
    ['Will you provide tax advice?', 'No. We maintain agreed data and tax-code mappings, not legal tax determinations.'],
    ['Can you help investigate underquoted shipments?', 'We compare the values used by checkout against the verified package data and agreed rating setup.'],
  ] },
  { record: ['Vehicle lookup', 'Model only · several trims share the same name', 'Year, make, model and applicable trim captured before matching'], pains: 'Buyers don’t know which fields to search|Ambiguous vehicles return too many items|Some applications lack exclusions|Staff field repeat fitment questions', scope: 'Design the vehicle lookup flow|Connect verified application data|Handle ambiguous or unmatched requests|Validate common lookup scenarios', faq: [
    ['Does the tool need year, make, and model?', 'Those usually start the lookup; configuration details are needed when the source distinguishes them.'],
    ['Can the chatbot replace verified product fitment?', 'No. It should work from verified application data and flag gaps rather than guess.'],
    ['What happens when there is no match?', 'The lookup should explain that it couldn’t verify a match and offer a next step.'],
    ['Can it show my own catalog?', 'That depends on access to your product and application data and the scope of integration.'],
    ['Can I test the existing lookup?', 'Yes. Use the live demo on this page to see the existing vehicle-based experience.'],
  ] },
  { record: ['Wheel imagery record', 'One generic angle assigned to several wheel finishes', 'Approved image set attached to the matching wheel and finish'], pains: 'Product photos don’t show the right finish|Shoppers can’t picture a wheel on the vehicle|Image sets aren’t keyed to product IDs|The same render is reused for mismatched variants', scope: 'Map wheel and finish identifiers|Organize approved image assets|Connect vehicle selection and model data|Validate representative storefront examples', faq: [
    ['Does the visualization confirm fitment?', 'No. The image shows appearance; fitment needs verified technical and application data.'],
    ['Can I show finishes separately?', 'Yes, when the correct asset and identifier are available for each finish.'],
    ['What images do I need?', 'Start with the approved wheel and vehicle assets in the formats required by the visualizer.'],
    ['Can it use my store’s products?', 'We can scope the connection once we know how the catalog, images, and fitment records are keyed.'],
    ['Where can I try it?', 'Open the live wheel visualizer demo linked on this page.'],
  ] },
]
