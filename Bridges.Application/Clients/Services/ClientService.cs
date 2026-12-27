using Bridges.Application.Clients.DTOs;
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

        public Client Create(CreateClientRequest request)
        {
            var Client = new Client
            {
                Id = _clients.Max(client => client.Id) + 1,
                Name = request.Name,
                Email = request.Email,
                Phone = request.Phone
            };

            _clients.Add(Client);
            return Client;
        }

        public bool Delete(int id)
        {
            var client = GetById(id);
            if(client is null)
            {
                return false;
            }

            _clients.Remove(client);
            return true;
        }

        public IEnumerable<Client> GetAll()
        {
            return _clients;
        }

        public Client? GetById(int id)
        {
            return _clients.FirstOrDefault(client => client.Id == id);
        }

        public Client? Update(int id, UpdateClientRequest request)
        {
            var client = GetById(id);

            if(client == null)
            {
                return null;
            }

            client.Name = request.Name;
            client.Email = request.Email;
            client.Phone = request.Phone;

            return client;
        }
    }
}
