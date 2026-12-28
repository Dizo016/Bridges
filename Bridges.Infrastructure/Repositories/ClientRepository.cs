using System;
using Bridges.Application.Clients.Interfaces;
using System.Collections.Generic;
using System.Text;
using Bridges.Domain.Entities;
using Bridges.Infrastructure.Data;

namespace Bridges.Infrastructure.Repositories
{
    public class ClientRepository : IClientRepository
    {
        private readonly AppDbContext _context;

        public ClientRepository(AppDbContext context)
        {
            _context = context;
        }

        public void Add(Client client)
        {
            _context.Clients.Add(client);
        }

        public void Delete(Client client)
        {
            _context.Clients.Remove(client);
        }

        public IEnumerable<Client> GetAll()
        {
            return _context.Clients.ToList();
        }

        public Client? GetById(int id)
        {
            return _context.Clients.FirstOrDefault(client => client.Id == id);
        }

        public void SaveChanges()
        {
            _context.SaveChanges();
        }

        public void Update(Client client)
        {
            _context.Clients.Update(client);

        }
    }
}
