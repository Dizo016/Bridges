using System;
using Bridges.Application.Clients.Interfaces;
using System.Collections.Generic;
using System.Text;
using Bridges.Domain.Entities;
using Bridges.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Bridges.Infrastructure.Repositories
{
    public class ClientRepository : IClientRepository
    {
        //Injeção de dependência do contexto do banco de dados
        private readonly AppDbContext _context;

        public ClientRepository(AppDbContext context)
        {
            _context = context;
        }

        //********************************************************
        //Implementação dos métodos da interface IClientRepository
        //********************************************************

        //CREATE************************************
        public async Task AddAsync(Client client)
        {
            await _context.Clients.AddAsync(client);
        }
        //******************************************

        //READ**************************************
        public async Task<IEnumerable<Client>> GetAllAsync()
        {
            return await _context.Clients.ToListAsync();
        }

        public async Task<Client?> GetByIdAsync(int id)
        {
            return await _context.Clients.FirstOrDefaultAsync(client => client.Id == id);
        }
        //******************************************

        //UPDATE************************************
        public void Update(Client client)
        {
            _context.Clients.Update(client);

        }
        //******************************************

        //DELETE************************************

        public void Delete(Client client)
        {
            _context.Clients.Remove(client);
        }
        //******************************************

        //SAVE CHANGES*******************************
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
        //******************************************


    }
}
