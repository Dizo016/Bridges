using Bridges.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Bridges.Application.Clients.Interfaces
{
    public interface IClientService
    {
        IEnumerable<Client> GetAll();

        Client? GetById(int id);
    }
}
