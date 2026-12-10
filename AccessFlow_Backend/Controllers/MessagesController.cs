using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using UserManagementSystem.Core.Constants;
using UserManagementSystem.Core.Dtos.Message;
using UserManagementSystem.Core.Interfaces;

namespace UserManagementSystem.Controllers
{
    //STEP 34: CREATING A CONTROLLER CLASS FOR MESSAGE SERVICE: 
    [Route("api/[controller]")]
    [ApiController]
    public class MessagesController : ControllerBase
    {
        private readonly IMessageService messageService;

        public MessagesController(IMessageService messageService)
        {
            this.messageService = messageService;
        }

        //ROUTE -> CREATE A NEW MESSAGE TO SEND TO ANOTHER USER: 

        [HttpPost]
        [Route("create")]
        [Authorize]

        public async Task<IActionResult> CreateNewMessage([FromBody]CreateMessageDto createMessageDto)
        {
            var result = await messageService.CreateNewMessageAsync(User, createMessageDto);
            if(result.IsSucceed)
            {
            return Ok(result.Message);
            }
            //IF ANY ERROR: 
            return StatusCode(result.StatusCode, result.Message);  //SHOW THE ERROR , WITH STATUSCODE AND ERROR MESSAGE...
        }

        //ROUTE -> GET ALL MESSAGES FOR THE CURRENT USER, EITHER AS SENDER OR AS RECEIVER: 
        [HttpGet]
        [Route("mine")]
        [Authorize]
        public async Task<ActionResult<IEnumerable<GetMessageDto>>> GetMyMessages()
        {
            var messages = await messageService.GetMyMessagesAsync(User);
            return Ok(messages);
        }

        //ROUTE -> GET ALL MESSAGES WITH 'OWNER' ACCESS AND 'ADMIN' ACCESS: 
        [HttpGet]
        [Authorize(Roles =StaticUserRoles.OwnerAdmin)]

        public async Task<ActionResult<IEnumerable<GetMessageDto>>> GetMessages()
        {
            var messages = await messageService.GetMessagesAsync();
            return Ok(messages);
        }





    }
}
