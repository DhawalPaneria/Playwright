# Amazon.in Search Product QA Plan

## Application Overview

Amazon India search-product validation scenarios for smoke and regression coverage.

## Test Scenarios

### 1. Amazon Search Product Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Search for a valid product keyword

**File:** `tests/amazon-search.spec.ts`

**Steps:**
  1. Open https://www.amazon.in and enter a known keyword such as 'wireless mouse' in the search box.
    - expect: The search results page loads and shows product cards related to the keyword.
  2. Press Enter to submit the search.
    - expect: The URL contains a search query parameter and the results page is displayed.

#### 1.2. Search should be case-insensitive

**File:** `tests/amazon-search.spec.ts`

**Steps:**
  1. Search for 'WIRELESS MOUSE' using uppercase letters.
    - expect: The system returns the same product result set as the lowercase search.

#### 1.3. Different product category search

**File:** `tests/amazon-search.spec.ts`

**Steps:**
  1. Search for 'laptop'.
    - expect: The results page loads and shows laptop-related products.

#### 1.4. Open a product from search results

**File:** `tests/amazon-search.spec.ts`

**Steps:**
  1. Click the first visible product on the results page.
    - expect: The product detail page opens and the product title is visible.

#### 1.5. Invalid search should show no matching results

**File:** `tests/amazon-search.spec.ts`

**Steps:**
  1. Search for a non-existent term such as 'zzzznonexistentproductabc123'.
    - expect: The page handles the search gracefully with no results or a clear empty-state message.
