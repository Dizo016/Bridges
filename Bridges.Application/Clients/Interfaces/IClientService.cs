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
        IEnumerable<Client> GetAll();

        //metodo para obter um cliente pelo id
        Client? GetById(int id);

        //metodo para criar um novo cliente
        Client Create(CreateClientRequest request);

        //metodo para atualizar um cliente existente
        Client? Update(int id, UpdateClientRequest request);

        //metodo para deletar um cliente existente
        bool Delete(int id);
    }
}
