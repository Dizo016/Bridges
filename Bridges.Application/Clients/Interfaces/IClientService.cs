using Bridges.Application.Clients.DTOs;
using Bridges.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Bridges.Application.Clients.Interfaces
{
    public interface IClientService
    {
        //metodo para obter todos os clientes
        Task <IEnumerable<Client>> GetAllAsync();

        //metodo para obter um cliente pelo id
        Task <Client?> GetByIdAsync(int id);

        //metodo para criar um novo cliente
        Task <Client> CreateAsync(CreateClientRequest request);

        //metodo para atualizar um cliente existente
        Task <Client?> UpdateAsync(int id, UpdateClientRequest request);

        //metodo para deletar um cliente existente
        Task <bool> DeleteAsync(int id);
    }
}
