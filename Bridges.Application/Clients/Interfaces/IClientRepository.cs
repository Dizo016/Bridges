using Bridges.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Bridges.Application.Clients.Interfaces
{
    public interface IClientRepository
    {
        IEnumerable<Client> GetAll();

        Client? GetById(int id);

        void Add(Client client);

        void Update(Client client);

        void Delete(Client client);

        void SaveChanges();
    }
}
