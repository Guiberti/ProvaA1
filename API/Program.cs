using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
    options.AddPolicy("Acesso Total",
        configs => configs
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod())
);

var app = builder.Build();

app.MapGet("/", () => "GUILHERME DUDU BERTI");

// Habilita CORS para permitir chamadas do frontend
app.UseCors("Acesso Total");

// ENDPOINTS DE CHAMADO
// GET: http://localhost:5273/api/chamado/listar
app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});

// POST: http://localhost:5273/api/chamado/cadastrar
app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

// PUT: http://localhost:5273/api/chamado/alterar/{id}
app.MapPut("/api/chamado/alterar/{id}", (
    [FromServices] AppDataContext ctx,
    [FromRoute] string id,
    [FromBody] AlterarStatus? dados
) =>
{
    var chamado = ctx.Chamados.FirstOrDefault(c => c.ChamadoId == id);
    if (chamado == null)
    {
        return Results.NotFound("Chamado não encontrado");
    }

    if (dados is null || string.IsNullOrWhiteSpace(dados.Status))
    {
        return Results.BadRequest("Informe o campo 'status' no corpo da requisição.");
    }

    var permitidos = new[] { "Resolvido", "Em atendimento" };
    var novoStatusEntrada = dados.Status.Trim();

    if (!permitidos.Contains(novoStatusEntrada, StringComparer.OrdinalIgnoreCase))
    {
        return Results.BadRequest($"Status inválido. Use apenas: {string.Join(", ", permitidos)}");
    }

    var novoStatus = permitidos.First(s => s.Equals(novoStatusEntrada, StringComparison.OrdinalIgnoreCase));

    chamado.Status = novoStatus;
    ctx.Chamados.Update(chamado);
    ctx.SaveChanges();

    return Results.Ok(chamado);
});


// GET: http://localhost:5273/api/chamado/naoresolvidos
app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var lista = ctx.Chamados
        .Where(c => c.Status != "Resolvido")
        .ToList();

    if (lista.Count == 0)
    {
        return Results.NotFound("Nenhum chamado não resolvido encontrado");
    }

    return Results.Ok(lista);
});

// GET: http://localhost:5273/api/chamado/resolvidos
app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var lista = ctx.Chamados
        .Where(c => c.Status == "Resolvido")
        .ToList();

    if (lista.Count == 0)
    {
        return Results.NotFound("Nenhum chamado resolvido encontrado");
    }

    return Results.Ok(lista);
});

app.Run();

public class AlterarStatus
{
    public string? Status { get; set; }
}
