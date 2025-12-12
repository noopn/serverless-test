// https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_SendEmail.html

import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

export const handler = async (event) => {
  const email = event.Payload.email;
  console.log("用户的邮件地址是", email);
  // 发送邮件

  const config = {}; // type is SESv2ClientConfig
  const client = new SESv2Client(config);
  const input = {
    FromEmailAddress: "serverless@iftrue.me",
    // FromEmailAddressIdentityArn: "STRING_VALUE",
    Destination: {
      // Destination
      ToAddresses: [
        // EmailAddressList
        "sunzhiqi@live.com",
      ],
      // CcAddresses: ["STRING_VALUE"],
      // BccAddresses: ["STRING_VALUE"],
    },
    // ReplyToAddresses: ["STRING_VALUE"],
    // FeedbackForwardingEmailAddress: "STRING_VALUE",
    // FeedbackForwardingEmailAddressIdentityArn: "STRING_VALUE",
    Content: {
      // EmailContent
      Simple: {
        // Message
        Subject: {
          // Content
          Data: "提醒玩游戏的自动化测试邮件", // required
          // Charset: "STRING_VALUE",
        },
        Body: {
          // Body
          Text: {
            Data: "提醒玩游戏的自动化测试邮件", // required
            // Charset: "STRING_VALUE",
          },
          Html: {
            Data: "<h1>哈哈哈哈</h1>", // required
            // Charset: "STRING_VALUE",
          },
        },
        // Headers: [
        //   // MessageHeaderList
        //   {
        //     // MessageHeader
        //     Name: "STRING_VALUE", // required
        //     Value: "STRING_VALUE", // required
        //   },
        // ],
        // Attachments: [
        //   // AttachmentList
        //   {
        //     // Attachment
        //     RawContent: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")           // required
        //     ContentDisposition: "ATTACHMENT" || "INLINE",
        //     FileName: "STRING_VALUE", // required
        //     ContentDescription: "STRING_VALUE",
        //     ContentId: "STRING_VALUE",
        //     ContentTransferEncoding:
        //       "BASE64" || "QUOTED_PRINTABLE" || "SEVEN_BIT",
        //     ContentType: "STRING_VALUE",
        //   },
        // ],
      },
      // Raw: {
      //   // RawMessage
      //   Data: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")       // required
      // },
      //   Template: {
      //     // Template
      //     TemplateName: "STRING_VALUE",
      //     TemplateArn: "STRING_VALUE",
      //     TemplateContent: {
      //       // EmailTemplateContent
      //       Subject: "STRING_VALUE",
      //       Text: "STRING_VALUE",
      //       Html: "STRING_VALUE",
      //     },
      //     TemplateData: "STRING_VALUE",
      //     Headers: [
      //       {
      //         Name: "STRING_VALUE", // required
      //         Value: "STRING_VALUE", // required
      //       },
      //     ],
      //     Attachments: [
      //       {
      //         RawContent: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")           // required
      //         ContentDisposition: "ATTACHMENT" || "INLINE",
      //         FileName: "STRING_VALUE", // required
      //         ContentDescription: "STRING_VALUE",
      //         ContentId: "STRING_VALUE",
      //         ContentTransferEncoding:
      //           "BASE64" || "QUOTED_PRINTABLE" || "SEVEN_BIT",
      //         ContentType: "STRING_VALUE",
      //       },
      //     ],
      //   },
    },
    // EmailTags: [
    //   // MessageTagList
    //   {
    //     // MessageTag
    //     Name: "STRING_VALUE", // required
    //     Value: "STRING_VALUE", // required
    //   },
    // ],
    // ConfigurationSetName: "STRING_VALUE",
    // EndpointId: "STRING_VALUE",
    // TenantName: "STRING_VALUE",
    // ListManagementOptions: {
    //   // ListManagementOptions
    //   ContactListName: "STRING_VALUE", // required
    //   TopicName: "STRING_VALUE",
    // },
  };
  const command = new SendEmailCommand(input);
  const response = await client.send(command);
  // { // SendEmailResponse
  //   MessageId: "STRING_VALUE",
  // };

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  };
};
