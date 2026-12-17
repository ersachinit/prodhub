namespace ProdHub.Domain.Entities;

public class Category
{
    public int Id { get; set; }
    public int? ParentId { get; set; }
    public string Name { get; set; } = string.Empty;
    public Category? Parent { get; set; }
    public ICollection<Product> Products { get; set; } = [];
}