var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/api/hello", () => new { message = "Sammle Pisten, nicht nur Kilometer!" });

app.Run();
