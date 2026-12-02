
using Microsoft.AspNetCore.Mvc;
using ContosoPizza.Models;
using ContosoPizza.Services;

namespace ContosoPizza.Controllers
{
    [ApiController]
    [Route("pizza")]
    public class PizzaController : ControllerBase
    {
        private readonly PizzaService _service;

        public PizzaController(PizzaService service)
        {
            _service = service;
        }

        // GET: /pizza
        [HttpGet]
        public async Task<ActionResult<List<Pizza>>> GetAll()
        {
            return await _service.GetAll();
        }

        // GET: /pizza/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Pizza>> Get(int id)
        {
            var pizza = await _service.Get(id);

            if (pizza == null)
                return NotFound();

            return pizza;
        }

        // POST: /pizza
        [HttpPost]
        public async Task<IActionResult> Create(Pizza pizza)
        {
            await _service.Add(pizza);

            return CreatedAtAction(
                nameof(Get),
                new { id = pizza.Id },
                pizza
            );
        }

        // PUT: /pizza/1
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id, Pizza pizza)
        {
            if (id != pizza.Id)
                return BadRequest();

            bool updated = await _service.Update(pizza);

            if (!updated)
                return NotFound();

            return NoContent();
        }

        // DELETE: /pizza/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            bool deleted = await _service.Delete(id);

            if (!deleted)
                return NotFound();

            return NoContent();
        }
    }
}
