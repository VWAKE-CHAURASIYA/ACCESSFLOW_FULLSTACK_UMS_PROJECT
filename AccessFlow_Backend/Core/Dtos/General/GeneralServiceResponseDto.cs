namespace UserManagementSystem.Core.Dtos.General
{
    //STEP 16: IT IS JUST A SIMPLE CLASS, THAT PROVIDES A SERVICE RESPONSE TO FRONTEND SIDE: 
    public class GeneralServiceResponseDto
    {
        public bool IsSucceed { get; set; }
        public int StatusCode { get; set; }
        public string Message { get; set; }
    }
}
