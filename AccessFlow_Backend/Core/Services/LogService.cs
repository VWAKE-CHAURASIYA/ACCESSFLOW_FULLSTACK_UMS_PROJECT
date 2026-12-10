using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using UserManagementSystem.Core.DbContext;
using UserManagementSystem.Core.Dtos.Log;
using UserManagementSystem.Core.Entities;
using UserManagementSystem.Core.Interfaces;

namespace UserManagementSystem.Core.Services
{
    //STEP 28: ADD AND IMPLEMENT LOG SERVICES + [ALSO INJECTIONING, LOGSERVICE TO PROGRAM.CS FILE]
    public class LogService : ILogService
    {
        private readonly ApplicationDbContext context;

        //NOTE: INORDER TO WORK WITH LOGS, WE NEED TO ALSO TAKE REFERENCE OF DBCONTEXT, SO WE USE DI, TO USE THE DBCONTEXT SERVICES HERE: 
        public LogService(ApplicationDbContext context)
        {
            this.context = context;
        }



        public async Task SaveNewLog(string UserName, string Description)
        {
            var newLogs = new Log()
            {
                UserName = UserName,
                Description = Description
            };
            await context.Logs.AddAsync(newLogs);
            await context.SaveChangesAsync();
        }

        public async Task<IEnumerable<GetLogDto>> GetLogsAsync()
        {
            var logs = await context.Logs.Select(q => new GetLogDto
            {
                CreatedAt = q.CreatedAt,
                Description = q.Description,
                UserName = q.UserName
            })
            .OrderByDescending(q => q.CreatedAt)
            .ToListAsync();

            return logs;
        }

        public async Task<IEnumerable<GetLogDto>> GetMyLogsAsync(ClaimsPrincipal User)
        {
            var logs = await context.Logs
                .Where(q => q.UserName == User.Identity.Name) //WE ARE RECEIVING THE 'USER' FORM THE CONTROLLER, WHICH IS THE CLAIMS PRINCIPAL.
                .Select(q => new GetLogDto
                {
                    CreatedAt = q.CreatedAt,
                    Description = q.Description,
                    UserName = q.UserName,
                })
            .OrderByDescending(q => q.CreatedAt)
            .ToListAsync();

            return logs;
        }


    }
}
