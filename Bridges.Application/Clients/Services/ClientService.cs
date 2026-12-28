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
        private readonly IClientRepository _clientRepository;

        public ClientService(IClientRepository clientRepository)
        {
            _clientRepository = clientRepository;
        }

        public Client Create(CreateClientRequest request)
        {
            var client = new Client
            {
                Name = request.Name,
                Email = request.Email,
                Phone = request.Phone
            };

            _clientRepository.Add(client);
            _clientRepository.SaveChanges();

            return client;
        }

        public bool Delete(int id)
        {
            var client = _clientRepository.GetById(id);

            if (client is null)
            {
                return false;
            }

            _clientRepository.Delete(client);
            _clientRepository.SaveChanges();

            return true;
        }

        public IEnumerable<Client> GetAll()
        {
            return _clientRepository.GetAll();
        }

        public Client? GetById(int id)
        {
            return _clientRepository.GetById(id);
        }

        public Client? Update(int id, UpdateClientRequest request)
        {
            var client = _clientRepository.GetById(id);

            if (client is null)
            {
                return null;
            }

            client.Name = request.Name;
            client.Email = request.Email;
            client.Phone = request.Phone;

            _clientRepository.Update(client);
            _clientRepository.SaveChanges();

            return client;
        }
    }
}
