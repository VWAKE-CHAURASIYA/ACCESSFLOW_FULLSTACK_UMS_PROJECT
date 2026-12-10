using System.Security.Claims;
using UserManagementSystem.Core.Dtos.Log;

namespace UserManagementSystem.Core.Interfaces
{
    //STEP 26: CREATED INTERFACE FOR : ILOGSERVICES, WITH THEIR METHODS: 
    public interface ILogService
    {
        Task SaveNewLog(string UserName, string Description);
        Task<IEnumerable<GetLogDto>> GetLogsAsync();
        Task<IEnumerable<GetLogDto>> GetMyLogsAsync(ClaimsPrincipal User);
    }
}
