using System.Security.Claims;
using UserManagementSystem.Core.Dtos.General;
using UserManagementSystem.Core.Dtos.Message;

namespace UserManagementSystem.Core.Interfaces
{
    //STEP 27: CREATED AN INTERFACE FOR MESSAGE SERVICES, THAT WE CONSUME: 
    public interface IMessageService
    {
        Task<GeneralServiceResponseDto> CreateNewMessageAsync(ClaimsPrincipal User, CreateMessageDto createMessageDto);
        Task<IEnumerable<GetMessageDto>> GetMessagesAsync();

        Task<IEnumerable<GetMessageDto>> GetMyMessagesAsync(ClaimsPrincipal User);
    }
}
