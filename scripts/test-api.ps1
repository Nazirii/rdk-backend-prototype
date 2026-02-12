# PowerShell script untuk test API endpoints
# Usage: .\scripts\test-api.ps1

$baseUrl = "http://localhost:3000/api/admin"
$errors = @()
$success = 0
$total = 0

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "🚀 Testing Article API Endpoints" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Function untuk test endpoint
function Test-Endpoint {
    param(
        [string]$Method,
        [string]$Url,
        [string]$Description,
        [hashtable]$Body = $null,
        [string]$ExpectedStatus = "200"
    )
    
    $script:total++
    Write-Host "[$script:total] Testing: $Description" -ForegroundColor Yellow
    Write-Host "    $Method $Url" -ForegroundColor Gray
    
    try {
        $headers = @{
            "Content-Type" = "application/json"
        }
        
        $params = @{
            Uri = $Url
            Method = $Method
            Headers = $headers
            ErrorAction = "Stop"
        }
        
        if ($Body) {
            $params.Body = ($Body | ConvertTo-Json -Depth 10)
            Write-Host "    Body: $($params.Body)" -ForegroundColor Gray
        }
        
        $response = Invoke-WebRequest @params
        $statusCode = $response.StatusCode
        
        if ($statusCode -eq $ExpectedStatus) {
            Write-Host "    ✓ Status: $statusCode" -ForegroundColor Green
            $script:success++
            
            $content = $response.Content | ConvertFrom-Json
            if ($content.data) {
                if ($content.data -is [array]) {
                    Write-Host "    ✓ Data: Array with $($content.data.Count) items" -ForegroundColor Green
                } else {
                    Write-Host "    ✓ Data: $($content.data | ConvertTo-Json -Compress -Depth 2)" -ForegroundColor Green
                }
            }
            if ($content.message) {
                Write-Host "    ✓ Message: $($content.message)" -ForegroundColor Green
            }
            if ($content.pagination) {
                Write-Host "    ✓ Pagination: Page $($content.pagination.page)/$($content.pagination.total_pages)" -ForegroundColor Green
            }
            return $content
        } else {
            Write-Host "    ✗ Unexpected Status: $statusCode (Expected: $ExpectedStatus)" -ForegroundColor Red
            $script:errors += "$Description - Status: $statusCode"
        }
        
    } catch {
        $errorMsg = $_.Exception.Message
        $statusCode = $_.Exception.Response.StatusCode.Value__
        
        Write-Host "    ✗ Error: $errorMsg" -ForegroundColor Red
        Write-Host "    ✗ Status Code: $statusCode" -ForegroundColor Red
        
        # Try to get error response body
        try {
            $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
            $errorBody = $reader.ReadToEnd() | ConvertFrom-Json
            Write-Host "    ✗ Response: $($errorBody | ConvertTo-Json -Compress)" -ForegroundColor Red
            $script:errors += "$Description - $($errorBody.message)"
        } catch {
            $script:errors += "$Description - $errorMsg"
        }
    }
    
    Write-Host ""
}

# ========================================
# 1. Test GET All Articles
# ========================================
Write-Host "`n--- GET All Articles ---`n" -ForegroundColor Magenta
$articles = Test-Endpoint -Method "GET" -Url ($baseUrl + "/articles?page=1&limit=5") -Description "Get all articles (page 1, limit 5)"
Test-Endpoint -Method "GET" -Url ($baseUrl + "/articles?category=renungan&status=published") -Description "Get articles (category: renungan, status: published)"
Test-Endpoint -Method "GET" -Url ($baseUrl + "/articles?search=ramadhan") -Description "Search articles (keyword: ramadhan)"

# ========================================
# 2. Test POST Create Article
# ========================================
Write-Host "`n--- POST Create Article ---`n" -ForegroundColor Magenta
$newArticle = @{
    title = "Test Article dari API $(Get-Date -Format 'HH:mm:ss')"
    content = "<p>Ini adalah artikel test yang dibuat melalui API testing.</p>"
    excerpt = "Excerpt dari artikel test"
    thumbnail = "https://picsum.photos/seed/test/800/600"
    category = "test"
    week = 1
    status = "draft"
    authorName = "API Tester"
}

$createdArticle = Test-Endpoint -Method "POST" -Url "$baseUrl/articles" -Body $newArticle -Description "Create new article" -ExpectedStatus "201"

# ========================================
# 3. Test GET Single Article
# ========================================
if ($createdArticle -and $createdArticle.data.id) {
    Write-Host "`n--- GET Single Article ---`n" -ForegroundColor Magenta
    $articleId = $createdArticle.data.id
    $article = Test-Endpoint -Method "GET" -Url "$baseUrl/articles/$articleId" -Description "Get article by ID: $articleId"
}

# Ambil ID dari list jika create gagal
if (-not $articleId -and $articles -and $articles.data -and $articles.data.Count -gt 0) {
    $articleId = $articles.data[0].id
    Write-Host "`n--- GET Single Article (using first from list) ---`n" -ForegroundColor Magenta
    $article = Test-Endpoint -Method "GET" -Url "$baseUrl/articles/$articleId" -Description "Get article by ID: $articleId"
}

# ========================================
# 4. Test PUT Update Article
# ========================================
if ($articleId) {
    Write-Host "`n--- PUT Update Article ---`n" -ForegroundColor Magenta
    $updateData = @{
        title = "Updated: Test Article $(Get-Date -Format 'HH:mm:ss')"
        status = "published"
        authorName = "Updated Tester"
    }
    
    Test-Endpoint -Method "PUT" -Url "$baseUrl/articles/$articleId" -Body $updateData -Description "Update article: $articleId"
}

# ========================================
# 5. Test DELETE Article
# ========================================
if ($articleId) {
    Write-Host "`n--- DELETE Article ---`n" -ForegroundColor Magenta
    Test-Endpoint -Method "DELETE" -Url "$baseUrl/articles/$articleId" -Description "Delete article: $articleId"
}

# ========================================
# 6. Test Error Cases
# ========================================
Write-Host "`n--- Testing Error Cases ---`n" -ForegroundColor Magenta

# Invalid ID
try {
    Test-Endpoint -Method "GET" -Url "$baseUrl/articles/invalid_id_123" -Description "Get article with invalid ID (should return 404)"
} catch {}

# Invalid create data
try {
    $invalidData = @{
        title = ""
        content = ""
    }
    Test-Endpoint -Method "POST" -Url "$baseUrl/articles" -Body $invalidData -Description "Create article with invalid data (should return 400)"
} catch {}

# ========================================
# Summary
# ========================================
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "📊 Test Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Total Tests: $total" -ForegroundColor White
Write-Host "Success: $success" -ForegroundColor Green
Write-Host "Failed: $($total - $success)" -ForegroundColor Red

if ($errors.Count -gt 0) {
    Write-Host "`n❌ Errors:" -ForegroundColor Red
    $errors | ForEach-Object { Write-Host "   - $_" -ForegroundColor Red }
} else {
    Write-Host "`n✅ All tests passed!" -ForegroundColor Green
}

Write-Host "`n========================================`n" -ForegroundColor Cyan
