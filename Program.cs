
using ContosoPizza.Data;
using ContosoPizza.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Register controllers
builder.Services.AddControllers();

// Register OpenAPI
builder.Services.AddOpenApi();

// Configure SQL Server database
builder.Services.AddDbContext<PizzaContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString(
            "PizzaConnection"
        )
    )
);

// Register service
builder.Services.AddScoped<PizzaService>();

var app = builder.Build();

// OpenAPI documentation
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// Enable frontend
app.UseDefaultFiles();
app.UseStaticFiles();

// Register API controllers
app.MapControllers();

app.Run();
