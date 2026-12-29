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

        //Injeção de dependência do repositório de clientes
        private readonly IClientRepository _clientRepository;

        public ClientService(IClientRepository clientRepository)
        {
            _clientRepository = clientRepository;
        }

        //Implementação dos métodos da interface IClientService
        public async Task <Client> CreateAsync(CreateClientRequest request)
        {
            var client = new Client
            {
                Name = request.Name,
                Email = request.Email,
                Phone = request.Phone
            };

            await _clientRepository.AddAsync(client);
            await _clientRepository.SaveChangesAsync();

            return client;
        }

        public async Task<IEnumerable<Client>> GetAllAsync()
        {
            return await _clientRepository.GetAllAsync();
        }

        public async Task<Client?> GetByIdAsync(int id)
        {
            return await _clientRepository.GetByIdAsync(id);
        }

        public async Task<Client?> UpdateAsync(int id, UpdateClientRequest request)
        {
            var client = await _clientRepository.GetByIdAsync(id);

            if (client is null)
            {
                return null;
            }

            client.Name = request.Name;
            client.Email = request.Email;
            client.Phone = request.Phone;

            _clientRepository.Update(client);
            await _clientRepository.SaveChangesAsync();

            return client;
        }

        public async Task <bool> DeleteAsync(int id)
        {
            var client = await _clientRepository.GetByIdAsync(id);

            if (client is null)
            {
                return false;
            }

            _clientRepository.Delete(client);
            await _clientRepository.SaveChangesAsync();

            return true;
        }       
    }
}
