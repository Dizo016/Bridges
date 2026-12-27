using Bridges.Application.Clients.Interfaces;
using Bridges.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Bridges.Application.Clients.Services
{
    public class ClientService : IClientService
    {
        private readonly List<Client> _clients =
        [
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
        ];

        public IEnumerable<Client> GetAll()
        {
            return _clients;
        }

        public Client? GetById(int id)
        {
            return _clients.FirstOrDefault(client => client.Id == id);
        }
    }
}
