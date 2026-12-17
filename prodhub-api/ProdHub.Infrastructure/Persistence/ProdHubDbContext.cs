using Microsoft.EntityFrameworkCore;
using ProdHub.Domain.Entities;

namespace ProdHub.Infrastructure.Persistence;

public class ProdHubDbContext(DbContextOptions<ProdHubDbContext> options) : DbContext(options)
{
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Brand> Brands => Set<Brand>();
    public DbSet<Variant> Variants => Set<Variant>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(e =>
        {
            e.Property(p => p.Name).HasMaxLength(200).IsRequired();
            e.Property(p => p.Price).HasPrecision(18, 2);
            e.Property(p => p.Status).HasMaxLength(50);
            e.HasIndex(p => new { p.CategoryId, p.Status });
        });

        modelBuilder.Entity<Variant>(e =>
        {
            e.Property(v => v.Sku).HasMaxLength(100).IsRequired();
            e.HasIndex(v => v.Sku).IsUnique();
        });
    }
}