using Bridges.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Bridges.Application.Clients.Interfaces
{
    public interface IClientRepository
    {
        Task<IEnumerable<Client>> GetAllAsync();

        Task<Client?> GetByIdAsync(int id);

        Task AddAsync(Client client);

        void Update(Client client);

        void Delete(Client client);

        Task SaveChangesAsync();
    }
}
