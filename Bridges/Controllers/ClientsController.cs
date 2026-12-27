using Bridges.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Bridges.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ClientsController : ControllerBase
    {
        private static readonly List<Client> Clients = new()
        {
            new Client
            {
                Id = 1,
                Name = "John Smith",
                Email = "john@example.com",
                Phone = "123456789"
            },
            new Client
            {
                Id = 2,
                Name = "Mary Johnson",
                Email = "mary@example.com",
                Phone = "987654321"
            }
        };

        public ActionResult<IEnumerable<Client>> GetAll()
        {
            return Ok(Clients);
        }
    }
}
