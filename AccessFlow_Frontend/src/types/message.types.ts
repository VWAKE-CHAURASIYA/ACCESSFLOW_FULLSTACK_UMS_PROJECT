/*STEP 48: HERE WE DEFINE THE TYEPS AND INTERFACES: We define these interfaces after creating axiosInstance because they serve a completely different purpose.
- axiosInstance handles communication between React and your ASP.NET Core backend.
- TypeScript interfaces define the structure and types of the data that React sends to or receives from the backend. */

/* Frontend TypeScript interfaces should match the properties and data types of the JSON objects exchanged with your ASP.NET Core backend.

However, there is one important distinction: you should match the backend's DTO/API response structure, not necessarily every property in your database entity.

REMEMBER: Frontend TypeScript interfaces should generally match the properties and data types of the backend DTOs, but their names do not need to be identical.*/

export interface ISendMessageDto {
    receiverUserName: string;
    text: string;

}

//HERE WE DEFINE THE INTERFACE, [JUST LIKE AS: GETMESSAGEDTO IN BACKEND]: 
export interface IMessageDto extends ISendMessageDto {
    id:number;
    senderUserName : string;
    createdAt: string;
}


/* REMEMBER:
One final distinction:
- Backend DTO = Defines what the server accepts or returns.
- Frontend interface = Describes what the frontend expects to send or receive.
- Axios = Actually transfers the data. 
*/


/*===========================================INTERVIEWS THING:===================================
Remember this for interviews:
Backend DTOs define the data contract on the server side, whereas frontend DTOs (TypeScript interfaces) describe that same contract on the client side. They are separately defined but should remain compatible with the JSON exchanged between frontend and backend.

Do i need to connect them to get the data and store data ? 
Yes, but you don't connect the frontend DTO and backend DTO directly. Axios connects your React frontend to your ASP.NET Core backend and transfers the data between them.

Let's understand the complete process.

1. Suppose you want to send a message
Step 1: Define the frontend interface

export interface ISendMessageDto {
    receiverUserName: string;
    text: string;
}

Step 2: Create an object using that interface

const message: ISendMessageDto = {
    receiverUserName: "admin",
    text: "Hello Admin!"
};

Step 3: Send data using Axios

const response = await axiosInstance.post(
    "/messages",  message
);

"Axios sends the object as JSON to your backend.""

2. Backend receives the data
Your ASP.NET Core controller:

[HttpPost]
public async Task<IActionResult> SendMessage(SendMessageDto dto)
{
    // Access received data
    var receiver = dto.ReceiverUserName;
    var message = dto.Text;
    
    return Ok("Message received");
}

[ASP.NET Core automatically maps the incoming JSON to the SendMessageDto object through model binding.]

3. Backend stores the data
If you want to store the message in SQL Server:

var message = new Message
{
    ReceiverUserName = dto.ReceiverUserName,
    Text = dto.Text
};

_context.Messages.Add(message);
await _context.SaveChangesAsync();

Here: 
DTO receives the incoming data.
Entity represents the database record.
Entity Framework Core saves the record into SQL Server.

4. Complete data flow
React Component
User enters message

Frontend DTO
ISendMessageDto
🔃
Axios
Sends JSON through HTTP POST
🔃
Backend DTO
SendMessageDto receives JSON
🔃
Entity Framework Core
Maps data to Message entity
🔃
SQL Server Database
Data is stored permanently


5. What about retrieving data?
The process works in reverse:

React calls an API using Axios GET.
ASP.NET Core retrieves records from SQL Server.
Backend maps the records to response DTOs.
Backend returns JSON.
Axios receives the JSON.
React stores the received data in component state using useState.

Example:

const [messages, setMessages] = useState<IMessageDto[]>([]);

const getMessages = async () => {
    const response = await axiosInstance.get("/messages");
    setMessages(response.data);
};


[REMEMBER: One important concept: DTOs do not store data permanently. They only carry data between different layers. SQL Server stores your data permanently.]

-> But how it knows exactly the frontend dto should matCH to backend dto ?
Excellent question! This is an important concept in full-stack development.

The answer is: Neither Axios nor TypeScript automatically knows that your frontend DTO corresponds to your backend DTO. The matching happens through the JSON property names and ASP.NET Core's model binding.

Let's understand exactly how.

1. Frontend sends JSON
Suppose your frontend interface is:

export interface ISendMessageDto {
    receiverUserName: string;
    text: string;
}

You create an object:

const message: ISendMessageDto = {
    receiverUserName: "admin",
    text: "Hello!"
};

Then send it using Axios:

await axiosInstance.post("/api/messages", message);

Axios sends JSON similar to this:
{
    "receiverUserName": "admin",
    "text": "Hello!"
}

[Notice something important: The TypeScript interface itself is not sent to the backend. Only the actual JSON data is sent.

2. Backend receives JSON
Your backend has a C# DTO:

public class SendMessageDto
{
    public string ReceiverUserName { get; set; }
    public string Text { get; set; }
}

Your controller:

[HttpPost]
public IActionResult SendMessage(SendMessageDto dto)
{
    return Ok(dto);
}

Now, how does ASP.NET Core know which JSON property belongs to which C# property?

[Through model binding and JSON deserialization.
ASP.NET Core's default System.Text.Json configuration uses case-insensitive property matching for deserialization, and its web defaults support camelCase JSON.]


ASP.NET Core creates a SendMessageDto object and populates its properties.

3. Understand the actual connection

React – TypeScript
ISendMessageDto
->receiverUserName
->text

Axios
Serializes the object as JSON and sends HTTP request
🔃
JSON
receiverUserName: "admin"
text: "Hello!"
🔃
ASP.NET Core – Model Binding
JSON deserialization into C# DTO


Backend – C#
SendMessageDto
->ReceiverUserName
->Text



4. What if the property Names are different?
Suppose your frontend sends:
{
    "receiverName": "admin",
    "text": "Hello!"
}

[ But your backend expects: public string ReceiverUserName { get; set; }
Now the property names don't match. ASP.NET Core will not automatically know that receiverName means ReceiverUserName. ]

You need to map it explicitly, for example:

[JsonPropertyName("receiverName")]
public string ReceiverUserName { get; set; }

Now the backend knows that the incoming JSON property receiverName should populate ReceiverUserName.


Interview important
If an interviewer asks, "How do frontend and backend DTOs communicate?", you can answer:

"Frontend TypeScript interfaces define the expected structure of data. Axios sends the actual data as JSON over HTTP. ASP.NET Core uses model binding and JSON deserialization to map the incoming JSON properties to the corresponding backend DTO properties."

This is the actual mechanism that connects your React frontend with your ASP.NET Core backend. */ 