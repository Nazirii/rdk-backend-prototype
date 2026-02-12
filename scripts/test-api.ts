import "dotenv/config";

const baseUrl = "http://localhost:3000/api/admin";

interface TestResult {
  success: number;
  failed: number;
  errors: string[];
}

const result: TestResult = {
  success: 0,
  failed: 0,
  errors: [],
};

let testNumber = 0;
let articleId: string | null = null;

async function testEndpoint(
  method: string,
  url: string,
  description: string,
  body?: any,
  expectedStatus: number = 200
) {
  testNumber++;
  console.log(`\n[${testNumber}] Testing: ${description}`);
  console.log(`    ${method} ${url}`);

  try {
    const options: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
      console.log(`    Body: ${JSON.stringify(body, null, 2)}`);
    }

    const response = await fetch(url, options);
    const data = await response.json();

    if (response.status === expectedStatus) {
      console.log(`    ✓ Status: ${response.status}`);
      result.success++;

      if (data.data) {
        if (Array.isArray(data.data)) {
          console.log(`    ✓ Data: Array with ${data.data.length} items`);
        } else {
          console.log(`    ✓ Data:`, JSON.stringify(data.data, null, 2));
        }
      }

      if (data.message) {
        console.log(`    ✓ Message: ${data.message}`);
      }

      if (data.pagination) {
        console.log(
          `    ✓ Pagination: Page ${data.pagination.page}/${data.pagination.total_pages}`
        );
      }

      return data;
    } else {
      console.log(`    ✗ Unexpected Status: ${response.status} (Expected: ${expectedStatus})`);
      result.failed++;
      result.errors.push(`${description} - Status: ${response.status}`);
    }
  } catch (error: any) {
    console.log(`    ✗ Error: ${error.message}`);
    result.failed++;
    result.errors.push(`${description} - ${error.message}`);
  }
}

async function runTests() {
  console.log("\n========================================");
  console.log("🚀 Testing Article API Endpoints");
  console.log("========================================\n");

  // ========================================
  // 1. Test GET All Articles
  // ========================================
  console.log("\n--- GET All Articles ---\n");
  const articles = await testEndpoint(
    "GET",
    `${baseUrl}/articles?page=1&limit=5`,
    "Get all articles (page 1, limit 5)"
  );

  await testEndpoint(
    "GET",
    `${baseUrl}/articles?category=renungan&status=published`,
    "Get articles (category: renungan, status: published)"
  );

  await testEndpoint(
    "GET",
    `${baseUrl}/articles?search=ramadhan`,
    "Search articles (keyword: ramadhan)"
  );

  // ========================================
  // 2. Test POST Create Article
  // ========================================
  console.log("\n--- POST Create Article ---\n");
  const now = new Date().toLocaleTimeString("id-ID");
  const newArticle = {
    title: `Test Article dari API ${now}`,
    content: "<p>Ini adalah artikel test yang dibuat melalui API testing.</p>",
    excerpt: "Excerpt dari artikel test",
    thumbnail: "https://picsum.photos/seed/test/800/600",
    category: "test",
    week: 1,
    status: "draft",
    authorName: "API Tester",
  };

  const createdArticle = await testEndpoint(
    "POST",
    `${baseUrl}/articles`,
    "Create new article",
    newArticle,
    201
  );

  // ========================================
  // 3. Test GET Single Article
  // ========================================
  if (createdArticle?.data?.id) {
    articleId = createdArticle.data.id;
  } else if (articles?.data && articles.data.length > 0) {
    articleId = articles.data[0].id;
  }

  if (articleId) {
    console.log("\n--- GET Single Article ---\n");
    await testEndpoint(
      "GET",
      `${baseUrl}/articles/${articleId}`,
      `Get article by ID: ${articleId}`
    );

    // ========================================
    // 4. Test PUT Update Article
    // ========================================
    console.log("\n--- PUT Update Article ---\n");
    const updateData = {
      title: `Updated: Test Article ${now}`,
      status: "published",
      authorName: "Updated Tester",
    };

    await testEndpoint(
      "PUT",
      `${baseUrl}/articles/${articleId}`,
      `Update article: ${articleId}`,
      updateData
    );

    // ========================================
    // 5. Test DELETE Article
    // ========================================
    console.log("\n--- DELETE Article ---\n");
    await testEndpoint(
      "DELETE",
      `${baseUrl}/articles/${articleId}`,
      `Delete article: ${articleId}`
    );
  }

  // ========================================
  // 6. Test Error Cases
  // ========================================
  console.log("\n--- Testing Error Cases ---\n");

  // Invalid ID (should return 404)
  await testEndpoint(
    "GET",
    `${baseUrl}/articles/invalid_id_123`,
    "Get article with invalid ID (should return 404)",
    undefined,
    404
  );

  // Invalid create data (should return 400)
  const invalidData = {
    title: "",
    content: "",
  };
  await testEndpoint(
    "POST",
    `${baseUrl}/articles`,
    "Create article with invalid data (should return 400)",
    invalidData,
    400
  );

  // ========================================
  // Summary
  // ========================================
  console.log("\n========================================");
  console.log("📊 Test Summary");
  console.log("========================================");
  console.log(`Total Tests: ${result.success + result.failed}`);
  console.log(`Success: ${result.success}`);
  console.log(`Failed: ${result.failed}`);

  if (result.errors.length > 0) {
    console.log("\n❌ Errors:");
    result.errors.forEach((err) => console.log(`   - ${err}`));
  } else {
    console.log("\n✅ All tests passed!");
  }

  console.log("\n========================================\n");
}

// Check if server is running
async function checkServer() {
  try {
    const response = await fetch(`http://localhost:3000/health`);
    if (response.ok) {
      console.log("✓ Server is running\n");
      return true;
    }
  } catch (error) {
    console.error("❌ Server is not running!");
    console.error("   Please start the server first: npm run dev");
    return false;
  }
  return false;
}

// Main
(async () => {
  const serverRunning = await checkServer();
  if (serverRunning) {
    await runTests();
  }
  process.exit(result.failed > 0 ? 1 : 0);
})();
