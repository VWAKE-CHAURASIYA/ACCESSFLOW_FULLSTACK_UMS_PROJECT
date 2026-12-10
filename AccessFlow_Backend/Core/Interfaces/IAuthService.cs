using System.Security.Claims;
using UserManagementSystem.Core.Dtos.Auth;
using UserManagementSystem.Core.Dtos.General;

namespace UserManagementSystem.Core.Interfaces
{
    //STEP 25: HERE WE NEED TO DEFINE THE METHODS THAT IS CONSUMED BY THE AUTH SERVICE: 
    public interface IAuthService
    {
        Task<GeneralServiceResponseDto> SeedRolesAsync();
        Task<GeneralServiceResponseDto> RegisterAsync(RegisterDto registerDto);
        Task<LoginServiceResponseDto?> LoginAsync(LoginDto loginDto);
        Task<GeneralServiceResponseDto> UpdateRoleAsync(ClaimsPrincipal User, UpdateRoleDto updateRoleDto);

        Task<LoginServiceResponseDto?> MeAsync(MeDto meDto);

        Task<IEnumerable<UserInfoResult>> GetUsersListAsync();
        Task<UserInfoResult?> GetUserDetailsByUserNameAsync(string userName);
        Task<IEnumerable<string>> GetUsernamesListAsync();


    }
}
