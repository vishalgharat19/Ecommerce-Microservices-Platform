var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();
app.UseCors("Frontend");

var products = new List<Product>
{
    new(1, "Laptop Pro 14", "Performance laptop for work and study", 74999, 12, "Electronics", "💻"),
    new(2, "Wireless Headphones", "Noise-reducing wireless headphones", 3499, 40, "Electronics", "🎧"),
    new(3, "Smart Watch", "Fitness and notification smartwatch", 5999, 25, "Electronics", "⌚"),
    new(4, "Running Shoes", "Comfortable everyday running shoes", 2799, 30, "Fashion", "👟"),
    new(5, "Travel Backpack", "Lightweight backpack with laptop compartment", 1899, 18, "Accessories", "🎒"),
    new(6, "Coffee Maker", "Compact coffee maker for your home", 4299, 15, "Home", "☕")
};

app.MapGet("/", () => Results.Ok(new
{
    service = "Product Service",
    version = "1.0.0",
    status = "Running"
}));

app.MapGet("/health", () => Results.Ok(new { status = "Healthy" }));

app.MapGet("/api/products", (string? search, string? category) =>
{
    var result = products.AsEnumerable();

    if (!string.IsNullOrWhiteSpace(search))
        result = result.Where(p => p.Name.Contains(search, StringComparison.OrdinalIgnoreCase)
            || p.Description.Contains(search, StringComparison.OrdinalIgnoreCase));

    if (!string.IsNullOrWhiteSpace(category))
        result = result.Where(p => p.Category.Equals(category, StringComparison.OrdinalIgnoreCase));

    return Results.Ok(result);
});

app.MapGet("/api/products/{id:int}", (int id) =>
{
    var product = products.FirstOrDefault(p => p.Id == id);
    return product is null ? Results.NotFound() : Results.Ok(product);
});

app.MapPost("/api/products", (CreateProductRequest request) =>
{
    if (string.IsNullOrWhiteSpace(request.Name) || request.Price < 0 || request.Stock < 0)
        return Results.BadRequest(new { message = "Name is required; price and stock must be non-negative." });

    var id = products.Count == 0 ? 1 : products.Max(p => p.Id) + 1;
    var product = new Product(id, request.Name, request.Description ?? "", request.Price,
        request.Stock, request.Category ?? "General", request.Emoji ?? "🛍️");
    products.Add(product);

    return Results.Created($"/api/products/{id}", product);
});

app.Run();

record Product(int Id, string Name, string Description, decimal Price, int Stock, string Category, string Emoji);
record CreateProductRequest(string Name, string? Description, decimal Price, int Stock, string? Category, string? Emoji);
