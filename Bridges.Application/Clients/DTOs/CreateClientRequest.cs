using System;
using System.Collections.Generic;
using System.Text;

namespace Bridges.Application.Clients.DTOs
{
    public class CreateClientRequest
    {
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
    }
}
