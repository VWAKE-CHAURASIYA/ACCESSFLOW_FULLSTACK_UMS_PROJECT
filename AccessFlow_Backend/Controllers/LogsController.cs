using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using UserManagementSystem.Core.Constants;
using UserManagementSystem.Core.Dtos.Log;
using UserManagementSystem.Core.Interfaces;

namespace UserManagementSystem.Controllers
{
    //STEP 33: NOW CREATING A CONTROLLER CLASS, FOR LOGS: 
    [Route("api/[controller]")]
    [ApiController]
    public class LogsController : ControllerBase
    {
        private readonly ILogService logService;

        //FIRST, WE NEED TO ACCESS THE REFERERENCE OF LOGSERVICE USING DI, SO THAT WE CAN ACCESS THEIR METHODS: 
        public LogsController(ILogService logService)
        {
            this.logService = logService;
        }


        //NOW, ONCE TAKING REFERENCE, NOW DEFINING THE ENDPOINTS: 

        [HttpGet]
        [Authorize(Roles = StaticUserRoles.OwnerAdmin)]

        public async Task<ActionResult<IEnumerable<GetLogDto>>> GetLogs()
        {
            var logs = await logService.GetLogsAsync();
            return Ok(logs);
        }


        [HttpGet]
        [Authorize]  //MEANS, EVERYONE CAN ABLE TO ACCESS THIS ENDPOINT.
        [Route("mine")]

        public async Task<ActionResult<IEnumerable<GetLogDto>>> GetMyLogs()
        {
            var logs = await logService.GetMyLogsAsync(User);
            return Ok(logs);
        }
    }
}
