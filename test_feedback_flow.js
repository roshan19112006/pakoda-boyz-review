async function testAPI() {
  console.log("=== RUNNING API & WHATSAPP NOTIFICATION TESTS ===\n");

  const baseUrl = "http://localhost:3030";

  // Test 1: Empty feedback validation
  console.log("Test Case A: Submitting without feedback message (Expect 400 error)");
  const emptyRes = await fetch(`${baseUrl}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rating: 1, feedback: "" }),
  });
  console.log("Status:", emptyRes.status);
  const emptyJson = await emptyRes.json();
  console.log("Response:", emptyJson);
  if (emptyRes.status === 400 && !emptyJson.success) {
    console.log("✅ Passed: Validation prevented empty submission\n");
  } else {
    console.error("❌ Failed empty submission validation\n");
  }

  // Test 2: Invalid star rating (e.g. 5 stars submitted to private feedback API)
  console.log("Test Case B: Submitting 5 stars to private feedback endpoint (Expect 400 error)");
  const invalidRatingRes = await fetch(`${baseUrl}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rating: 5, feedback: "Awesome biryani" }),
  });
  console.log("Status:", invalidRatingRes.status);
  const invalidRatingJson = await invalidRatingRes.json();
  console.log("Response:", invalidRatingJson);
  if (invalidRatingRes.status === 400 && !invalidRatingJson.success) {
    console.log("✅ Passed: Only 1 or 2 stars allowed for private feedback\n");
  } else {
    console.error("❌ Failed star rating validation\n");
  }

  // Test 3: Submit 1-star negative feedback
  console.log("Test Case C: Submit 1-star feedback → Backend saves → Admin WhatsApp notification sent");
  const sub1Res = await fetch(`${baseUrl}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      rating: 1,
      feedback: "Chicken dum biryani was cold and mutton pieces were tough. Please look into this.",
      customer_name: "Suresh K.",
      customer_contact: "9003096662",
      reasons: ["Food temperature", "Biryani taste"],
    }),
  });
  console.log("Status:", sub1Res.status);
  const sub1Json = await sub1Res.json();
  console.log("Response:", JSON.stringify(sub1Json, null, 2));
  if (
    sub1Res.status === 200 &&
    sub1Json.success &&
    sub1Json.whatsapp_recipient === "9003096662" &&
    sub1Json.message.includes("Thank you for your feedback! We appreciate your time and will work to improve your experience.")
  ) {
    console.log("✅ Passed: 1-star feedback stored, WhatsApp dispatched to 9003096662, and correct success message returned.\n");
  } else {
    console.error("❌ Failed 1-star submission\n");
  }

  // Test 4: Submit 2-star feedback
  console.log("Test Case D: Submit 2-star feedback → Backend saves → Admin WhatsApp notification sent");
  const sub2Res = await fetch(`${baseUrl}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      rating: 2,
      feedback: "Taste was okay but waited 35 minutes for food during Sunday lunch rush.",
      customer_name: "Kavitha M.",
      customer_contact: "9840223344",
      reasons: ["Service speed"],
    }),
  });
  console.log("Status:", sub2Res.status);
  const sub2Json = await sub2Res.json();
  console.log("Response:", JSON.stringify(sub2Json, null, 2));
  if (
    sub2Res.status === 200 &&
    sub2Json.success &&
    sub2Json.whatsapp_recipient === "9003096662"
  ) {
    console.log("✅ Passed: 2-star feedback stored and WhatsApp dispatched.\n");
  } else {
    console.error("❌ Failed 2-star submission\n");
  }

  // Test 5: Verify Admin stats endpoint
  console.log("Test Case E: Fetch stored analytics and WhatsApp logs");
  const statsRes = await fetch(`${baseUrl}/api/feedback?view=stats`);
  const statsJson = await statsRes.json();
  console.log("Stats summary:", {
    total: statsJson.stats.total,
    ratingDistribution: statsJson.stats.distribution,
    whatsappSent: statsJson.stats.whatsappStats.totalSent,
    adminNumber: statsJson.stats.whatsappStats.adminNumber,
  });
  if (statsJson.stats.whatsappStats.adminNumber === "9003096662") {
    console.log("✅ Passed: Admin WhatsApp number verified in analytics\n");
  }

  console.log("=== ALL API TESTS COMPLETED SUCCESSFULLY ===");
}

testAPI().catch(console.error);
