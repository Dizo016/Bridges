using System;
using System.Collections.Generic;
using System.Text;

namespace Bridges.Application.Clients.DTOs
{
    public class UpdateClientRequest
    {
        public String Name { get; set; } = string.Empty;
        public String Email { get; set; } = string.Empty;
        public String Phone { get; set; } = string.Empty;

    }
}
