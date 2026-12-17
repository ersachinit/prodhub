namespace ProdHub.Domain.Entities;

public class Variant
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string Sku { get; set; } = string.Empty;
    public string Option { get; set; } = string.Empty;
    public Product Product { get; set; } = null!;
}