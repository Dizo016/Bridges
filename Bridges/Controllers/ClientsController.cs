using Bridges.Application.Clients.DTOs;
using Bridges.Application.Clients.Interfaces;
using Bridges.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Bridges.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ClientsController : ControllerBase
    {
        private readonly IClientService _clientService;

        public ClientsController(IClientService clientService)
        {
            _clientService = clientService;
        }

        [HttpGet]
        public ActionResult<IEnumerable<Client>> GetAll()
        {
            var clients = _clientService.GetAll();
            return Ok(clients);
        }

        [HttpGet("{id:int}")]
        public ActionResult<Client> GetById(int id)
        {
            var client = _clientService.GetById(id);
            if (client == null)
            {
                return NotFound();
            }
            return Ok(client);
        }

        [HttpPost]
        public ActionResult<Client> Create(CreateClientRequest request)
        {
            var client = _clientService.Create(request);

            return CreatedAtAction(
                nameof(GetById),
                new { id = client.Id },
                client
                );
        }

        [HttpDelete("{id:int}")]
        public IActionResult Delete(int id)
        {
            var deleted = _clientService.Delete(id);

            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }

        [HttpPut("{id:int}")]
        public ActionResult<Client> Update(int id, UpdateClientRequest request)
        {
            var client = _clientService.Update(id, request);

            if (client is null)
            {
                return NotFound();
            }
            return Ok(client);
        }
    }
}
