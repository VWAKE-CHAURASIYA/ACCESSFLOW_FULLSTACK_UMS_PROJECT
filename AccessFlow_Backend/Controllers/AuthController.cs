using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using UserManagementSystem.Core.Constants;
using UserManagementSystem.Core.Dtos.Auth;
using UserManagementSystem.Core.Interfaces;


//STEP 24: NOW ONCE CONFIG IS DONE FOR AUTHENTICATION, NOW WE NEED TO DEFINE THE CONTROLLER FOR THE FILES LIKE: AUTHCONTROLLER, LOGSCONTROLLER, MESSAGECONTROLER, AND TESTCONTROLLER: 

//STEP 35: NOW PERFORMING AUTHCONTROLLER: 
namespace UserManagementSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService authService;

        public AuthController(IAuthService authService)
        {
            this.authService = authService;
        }


        //ROUTE -> SEED ROLES TO DATABASE: 
        [HttpPost]
        [Route("seed-roles")]

        public async Task<IActionResult> SeedRoles()
        {
            var seedResult = await authService.SeedRolesAsync();
            return StatusCode(seedResult.StatusCode, seedResult.Message);
        }



        //ROUTE ->  REGISTER: 
        [HttpPost]
        [Route("register")]

        public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
        {
            var registerResult = await authService.RegisterAsync(registerDto);
            return StatusCode(registerResult.StatusCode, registerResult.Message);

        }


        //ROUTE -> LOGIN: 
        [HttpPost]
        [Route("login")]

        public async Task<ActionResult<LoginServiceResponseDto>> Login([FromBody] LoginDto loginDto) //HERE WE USE <ACTIONRESULT> INSTEAD OF <IACTIONRESULT> AS WE NEED TO PASS THE DATA OF 'LOGINSERVICERESPONSEDTO' TO FRONTEND SIDE: 
        {
            var loginResult = await authService.LoginAsync(loginDto);
            if (loginResult == null)
            {
                return Unauthorized("Your Credentials are Invalid...Please Contact to Admin");
            }
            return Ok(loginResult);
        }


        //ROUTE -> UPDATE USER ROLE: 
        //AN OWNER CAN CHANGE EVERYTHING.
        // AN ADMIN CAN CHANGE, JUST USER TO MANAGER, OR REVERSE.
        // MANAGER AND  USER ROLES DOES'NT HAVE ACCESS TO THIS ROUTE: 

        [HttpPost]
        [Route("update-role")]
        [Authorize(Roles = StaticUserRoles.OwnerAdmin)]

        public async Task<IActionResult> UpdateRole([FromBody] UpdateRoleDto updateRoleDto)
        {
            var updateRoleResult = await authService.UpdateRoleAsync(User, updateRoleDto);
            if (updateRoleResult.IsSucceed)
            {
                return Ok(updateRoleResult.Message);
            }
            else
            {
                return StatusCode(updateRoleResult.StatusCode, updateRoleResult.Message);
            }
        }


        //ROUTE -> GETTING DATA OF A USER  FROM ITS [JWT]:
        [HttpPost]
        [Route("me")]

        public async Task<ActionResult<LoginServiceResponseDto>> Me([FromBody] MeDto meDto)
        {
            try
            {
                var me = await authService.MeAsync(meDto);
                if (me is not null)
                {
                    return Ok(me);
                }
                else
                {
                    return Unauthorized("Invalid Tokens...");
                }
            }
            catch (Exception)
            {
                return Unauthorized("Invalid Tokens...");
            }
        }


        //ROUTE -> LIST OF ALL USERS WITH DETAILS: 
        [HttpGet]
        [Route("users")]

        public async Task<ActionResult<IEnumerable<UserInfoResult>>> GetUserInfo() //HERE WE NEED TO GET DATA AND SHOW IT TO 'FRONTEND' , SO WE USE' : ACTIONRESULT: 
        {
            var userList = await authService.GetUsersListAsync();
            return Ok(userList);
        }


        //ROUTE -> GET A USER BY 'USERNAME'

        [HttpGet]
        [Route("users/{userName}")]

        public async Task<ActionResult<UserInfoResult>> GetUserDetailsByUserName([FromRoute] string userName)  //REMEMBER HER: FROMROUTE
        {
            var user = await authService.GetUserDetailsByUserNameAsync(userName);
            if(user is not null)
            {
                return Ok(user);
            }
            else
            {
                return NotFound("UserName Not Found...");
            }
        }

        //ROUTE -> GET LISTS OF ALL USERNAMES FOR SEND MESSAGES: 
        [HttpGet]
        [Route("userNames")]

        public async Task<ActionResult<IEnumerable<string>>> GetUserNamesList()
        {
            var userNames = await authService.GetUsernamesListAsync();
            return Ok(userNames);
        }

        //STEP 36: TEST OUR BACKEND WITH SWAGGER: 
        //STEP 37: HARD CODING THE 'OWNER' ROLE MANUALLY ON DATABASE. [THAT'S WHAT WE ACUTUALLY DO IN THE REAL PROJECT].
        //STEP 38: DECODE OUR TOKENS IN [JWT.IO]{website}
        //STEP 39: SEND REQUEST HEADERS IN SWAGGER [USING PROGRAM.CS FILE] 
    }
}
