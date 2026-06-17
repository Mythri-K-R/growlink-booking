// Supabase Edge Function for sending contact form emails.
// Simple version that logs the message locally and sends via SendGrid if configured.

import { serve } from "std/server";

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  try {
    const { name, email, message } = await req.json();

    console.log("Contact form received:", { name, email, message });

    // Validate input
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: name, email, message",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const ownerEmail = Deno.env.get("OWNER_EMAIL") || "mythrikr88@gmail.com";
    const sendgridKey = Deno.env.get("SENDGRID_API_KEY");

    console.log("Using owner email:", ownerEmail);
    console.log("SendGrid API key configured:", !!sendgridKey);

    if (!sendgridKey) {
      console.warn("SENDGRID_API_KEY not configured - message logged only");
      return new Response(JSON.stringify({ success: true, logged: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Send via SendGrid
    const subject = `New contact message from ${name} via Balaji Nursery`;
    const emailBody = `
New contact message received:

From: ${name} <${email}>

Message:
${message}

---
Sent via Balaji Nursery website contact form
    `.trim();

    console.log("Sending email via SendGrid to:", ownerEmail);

    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${sendgridKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: ownerEmail }],
          },
        ],
        from: {
          email: "noreply@balajinursery.com",
          name: "Balaji Nursery Website",
        },
        subject: subject,
        content: [
          {
            type: "text/plain",
            value: emailBody,
          },
        ],
      }),
    });

    const responseText = await response.text();
    console.log("SendGrid response status:", response.status);
    console.log("SendGrid response:", responseText);

    if (!response.ok) {
      throw new Error(
        `SendGrid error: ${response.status} ${response.statusText} - ${responseText}`,
      );
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    console.error("Contact function error:", err);
    return new Response(
      JSON.stringify({
        error: err.message || "Internal server error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      },
    );
  }
});
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
});
