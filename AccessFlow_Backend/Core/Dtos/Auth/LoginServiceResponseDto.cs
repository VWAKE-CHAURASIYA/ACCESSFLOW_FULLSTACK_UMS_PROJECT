namespace UserManagementSystem.Core.Dtos.Auth
{
    //STEP 11: CREATING A LOGIN SERVICE RESPONSE DTO, THAT PASSES TO FRONTEND SIDE: 
    public class LoginServiceResponseDto
    {
        public string NewToken { get; set; }

        //THIS WOULD BE RETURNED DATA TO FRONTEND:  
        public UserInfoResult UserInfo { get; set; }
    }
}
