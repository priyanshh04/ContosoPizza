
using ContosoPizza.Data;
using ContosoPizza.Models;
using Microsoft.EntityFrameworkCore;

namespace ContosoPizza.Services
{
    public class PizzaService
    {
        private readonly PizzaContext _context;

        public PizzaService(PizzaContext context)
        {
            _context = context;
        }

        // READ all pizzas
        public async Task<List<Pizza>> GetAll()
        {
            return await _context.Pizzas
                .AsNoTracking()
                .ToListAsync();
        }

        // READ pizza by ID
        public async Task<Pizza?> Get(int id)
        {
            return await _context.Pizzas.FindAsync(id);
        }

        // CREATE
        public async Task Add(Pizza pizza)
        {
            pizza.Id = 0;

            _context.Pizzas.Add(pizza);

            await _context.SaveChangesAsync();
        }

        // UPDATE
        public async Task<bool> Update(Pizza pizza)
        {
            var existingPizza =
                await _context.Pizzas.FindAsync(pizza.Id);

            if (existingPizza == null)
                return false;

            existingPizza.Name = pizza.Name;

            existingPizza.IsGlutenFree =
                pizza.IsGlutenFree;

            await _context.SaveChangesAsync();

            return true;
        }

        // DELETE
        public async Task<bool> Delete(int id)
        {
            var pizza =
                await _context.Pizzas.FindAsync(id);

            if (pizza == null)
                return false;

            _context.Pizzas.Remove(pizza);

            await _context.SaveChangesAsync();

            return true;
        }
    }
}
