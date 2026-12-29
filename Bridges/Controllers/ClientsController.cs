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
        //Injeção de dependência do serviço de clientes
        private readonly IClientService _clientService;

        public ClientsController(IClientService clientService)
        {
            _clientService = clientService;
        }

        //Chamada dos métodos do serviço de clientes para cada rota da API

        [HttpGet]
        public async Task <ActionResult<IEnumerable<Client>>> GetAll()
        {
            var clients = await _clientService.GetAllAsync();
            return Ok(clients);
        }

        [HttpGet("{id:int}")]
        public async Task <ActionResult<Client>> GetById(int id)
        {
            var client = await _clientService.GetByIdAsync(id);
            if (client == null)
            {
                return NotFound();
            }
            return Ok(client);
        }

        [HttpPost]
        public async Task <ActionResult<Client>> Create(CreateClientRequest request)
        {
            var client = await _clientService.CreateAsync(request);

            return CreatedAtAction(
                nameof(GetById),
                new { id = client.Id },
                client
                );
        }

        [HttpDelete("{id:int}")]
        public async Task <IActionResult> Delete(int id)
        {
            var deleted = await _clientService.DeleteAsync(id);

            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }

        [HttpPut("{id:int}")]
        public async Task <ActionResult<Client>> Update(int id, UpdateClientRequest request)
        {
            var client = await _clientService.UpdateAsync(id, request);

            if (client is null)
            {
                return NotFound();
            }
            return Ok(client);
        }
    }
}
