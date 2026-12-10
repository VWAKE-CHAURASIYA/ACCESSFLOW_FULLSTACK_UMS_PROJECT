using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using UserManagementSystem.Core.DbContext;
using UserManagementSystem.Core.Dtos.General;
using UserManagementSystem.Core.Dtos.Message;
using UserManagementSystem.Core.Entities;
using UserManagementSystem.Core.Interfaces;

namespace UserManagementSystem.Core.Services
{
    //STEP 30: INHERITING THE INTERFACE FOR MESSAGE SERVICE, DEFINE THE METHODS: 


    public class MessageService : IMessageService
    {
        private readonly ApplicationDbContext context;
        private readonly ILogService logService;        // we use interfaces instead of directly depending on implementation classes to achieve loose coupling, flexibility, and easier testing.
        private readonly UserManager<ApplicationUser> userManager;

        //AS ALWAYS WE NEED TO INJECT THE SERVICES LIKE: DBCONTEXT TO USE WITH DATABASE] ALSO WE NEED TO ADD 2 MORE SERVICES LIKE: LOGSERVICE AND USERMANAGER: 
        public MessageService(ApplicationDbContext context, ILogService logService, UserManager<ApplicationUser> userManager)
        {
            this.context = context;
            this.logService = logService;
            this.userManager = userManager;
        }




        public async Task<GeneralServiceResponseDto> CreateNewMessageAsync(ClaimsPrincipal User, CreateMessageDto createMessageDto)
        {
            //VALIDATION: IF BOTH SENDER AND RECEIVER IS SAME: 
            if (User.Identity.Name == createMessageDto.ReceiverUserName)
            {
                return new GeneralServiceResponseDto()
                {
                    IsSucceed = false,
                    StatusCode = 400,
                    Message = "Sender And Receiver Should'nt Be Same...",
                };
            }
            ;

            //IF THE RECIEVERNAME IS NOT VALID, ALSO NOT IN THE DATABASE: 
            var isReceiverUserNameValid = userManager.Users.Any(q => q.UserName == createMessageDto.ReceiverUserName);
            if (!isReceiverUserNameValid)
            {
                return new GeneralServiceResponseDto()
                {
                    IsSucceed = false,
                    StatusCode = 400,
                    Message = "Receiver UserName Is Not Valid...",
                };
            }
            ;

            //IF RECEIVERNAME IS VALID, THEN WE STORE THE MESSAGE: 
            var newMessage = new Message()  //created an object of Message Class.
            {
                SenderUserName = User.Identity.Name, // BY USING THIS LINE: WE WILL BE SURED THAT THE USERNAME OF THE SENDER WILL BE THE NAME OF THE USER, THAT LOG INTO THE SYSTEM. 
                ReceiverUserName = createMessageDto.ReceiverUserName,
                Text = createMessageDto.Text,
            };

            //NOW ADD IT TO THE SYSTEM: 
            await context.Messages.AddAsync(newMessage);
            await context.SaveChangesAsync(); //SAVE THE CHANGES TO THE DATABASES.
            await logService.SaveNewLog(User.Identity.Name, "Send Message Successfully"); //THIS IS THE LOG, THAT WE ARE SIGNED IN TO OUR DATABASE.

            return new GeneralServiceResponseDto()
            {
                IsSucceed = true,
                StatusCode = 201,  //201, FOR CREATION
                Message = "Message Saved Successfully..."
            };
        }

        public async Task<IEnumerable<GetMessageDto>> GetMessagesAsync()
        {
            //HERE WE NEED TO GET ALL THE MESSAGE, SO WE SIMPLY TRAVERSE THE QUERY USING IQUERYABLE,  INTO CONTEXT AND READ THE MESSAGE SUING SELECT CLAUSE. 
            var messages = await context.Messages.Select(q => new GetMessageDto()
            {
                Id = q.Id,
                SenderUserName = q.SenderUserName,
                ReceiverUserName = q.ReceiverUserName,
                Text = q.Text,
                CreatedAt = q.CreatedAt,
            })
            .OrderByDescending(q => q.CreatedAt)
            .ToListAsync();
            return messages;
        }

        public async Task<IEnumerable<GetMessageDto>> GetMyMessagesAsync(ClaimsPrincipal User)
        {
            //HERE I NEED TO GET ONLY SPECIFIC MESSAGE BY THE USERNAME, SO FIRST WE NEED TO TAKE THE USERNAME, AND GET IT USING WHERE CLAUSE. 
            var loggedInUser = User.Identity.Name;
            var messages = await context.Messages
                .Where(q=>q.SenderUserName == loggedInUser || q.ReceiverUserName == loggedInUser)
                .Select(q=> new GetMessageDto()
            {
                Id = q.Id,
                SenderUserName = q.SenderUserName,
                ReceiverUserName = q.ReceiverUserName,
                Text = q.Text,
                CreatedAt = q.CreatedAt,
            }).OrderByDescending(q => q.CreatedAt)
            .ToListAsync();

            return messages;
        }
    }
}
