
using System.ComponentModel.DataAnnotations;

namespace ContosoPizza.Models
{
    public class Pizza
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        public bool IsGlutenFree { get; set; }
    }
}
