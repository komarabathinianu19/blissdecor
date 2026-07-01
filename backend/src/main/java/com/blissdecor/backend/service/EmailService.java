




package com.blissdecor.backend.service;

import com.blissdecor.backend.entity.Order;
import com.blissdecor.backend.entity.OrderItem;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendOrderConfirmationEmail(Order order) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        StringBuilder itemsHtml = new StringBuilder();

        for (OrderItem item : order.getItems()) {
            itemsHtml.append("""
                <tr>
                    <td style="padding:12px; border-bottom:1px solid #eee;">%s</td>
                    <td style="padding:12px; border-bottom:1px solid #eee; text-align:center;">%s</td>
                    <td style="padding:12px; border-bottom:1px solid #eee; text-align:center;">₹%s</td>
                    <td style="padding:12px; border-bottom:1px solid #eee; text-align:center;">₹%s</td>
                </tr>
            """.formatted(
                    item.getProductName(),
                    item.getQuantity(),
                    item.getPrice(),
                    item.getItemTotal()
            ));
        }

        String htmlContent = """
            <div style="margin:0; padding:0; background-color:#f5f0e8; font-family:Arial, sans-serif;">
              <div style="max-width:700px; margin:30px auto; background:#ffffff; border-radius:18px; overflow:hidden; box-shadow:0 8px 24px rgba(0,0,0,0.08);">
                
                <div style="background:#efe7dc; padding:30px 40px; text-align:center; border-bottom:1px solid #e3d8c8;">
                  <h1 style="margin:0; font-family:Georgia, serif; font-size:36px; color:#1f1a17;">Bliss Decor</h1>
                  <p style="margin:10px 0 0; font-size:15px; color:#5f5852;">Elegant interiors, thoughtfully delivered</p>
                </div>

                <div style="padding:35px 40px;">
                  <h2 style="margin:0 0 10px; font-family:Georgia, serif; color:#1f1a17; font-size:28px;">
                    Order Confirmation
                  </h2>
                  <p style="margin:0 0 25px; color:#5f5852; font-size:15px;">
                    Dear <strong>%s</strong>, your order has been placed successfully.
                  </p>

                  <div style="background:#faf7f2; border:1px solid #e7ddd1; border-radius:14px; padding:20px 24px; margin-bottom:25px;">
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Order ID:</strong> #%s</p>
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Email:</strong> %s</p>
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Phone:</strong> %s</p>
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Address:</strong> %s</p>
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Payment Method:</strong> %s</p>
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Payment Status:</strong> %s</p>
                    <p style="margin:0; color:#1f1a17;"><strong>Order Status:</strong> %s</p>
                  </div>

                  <h3 style="margin:0 0 14px; font-family:Georgia, serif; color:#1f1a17; font-size:22px;">
                    Order Summary
                  </h3>

                  <table style="width:100%%; border-collapse:collapse; background:#ffffff; border:1px solid #eee; border-radius:12px; overflow:hidden;">
                    <thead>
                      <tr style="background:#f3ece3;">
                        <th style="padding:14px; text-align:left; color:#1f1a17;">Product</th>
                        <th style="padding:14px; text-align:center; color:#1f1a17;">Qty</th>
                        <th style="padding:14px; text-align:center; color:#1f1a17;">Price</th>
                        <th style="padding:14px; text-align:center; color:#1f1a17;">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      %s
                    </tbody>
                  </table>

                  <div style="margin-top:24px; background:#faf7f2; border:1px solid #e7ddd1; border-radius:14px; padding:18px 22px;">
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Subtotal:</strong> ₹%s</p>
                    <p style="margin:0 0 8px; color:#1f1a17;"><strong>Delivery Charge:</strong> ₹%s</p>
                    <p style="margin:0; font-size:18px; color:#1f1a17;"><strong>Total Amount:</strong> ₹%s</p>
                  </div>

                  <div style="text-align:center; margin-top:30px;">
                    <a href="http://localhost:3002"
                       style="display:inline-block; background:#1f1a17; color:#ffffff; text-decoration:none; padding:14px 28px; border-radius:10px; font-weight:600;">
                       Continue Shopping
                    </a>
                  </div>

                  <p style="margin-top:30px; font-size:14px; color:#6d655d; line-height:1.7;">
                    Thank you for shopping with <strong>Bliss Decor</strong>. We’re delighted to bring elegance to your space.
                  </p>
                </div>
              </div>
            </div>
        """.formatted(
                order.getCustomerName(),
                order.getId(),
                order.getEmail(),
                order.getPhone(),
                order.getAddress(),
                order.getPaymentMethod(),
                order.getPaymentStatus(),
                order.getOrderStatus(),
                itemsHtml,
                order.getSubtotal(),
                order.getDeliveryCharge(),
                order.getTotalAmount()
        );

        helper.setFrom(fromEmail);
        helper.setTo(order.getEmail());
        helper.setSubject("Bliss Decor - Order Confirmation #" + order.getId());
        helper.setText(htmlContent, true);

        mailSender.send(message);
    }

public void sendContactMessageToAdmin(String customerName, String customerEmail, String customerMessage) throws MessagingException {
    MimeMessage message = mailSender.createMimeMessage();
    MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

    String htmlContent = """
        <div style="margin:0; padding:0; background-color:#f5f0e8; font-family:Arial, sans-serif;">
          <div style="max-width:700px; margin:30px auto; background:#ffffff; border-radius:18px; overflow:hidden; box-shadow:0 8px 24px rgba(0,0,0,0.08);">

            <div style="background:#efe7dc; padding:30px 40px; text-align:center; border-bottom:1px solid #e3d8c8;">
              <h1 style="margin:0; font-family:Georgia, serif; font-size:36px; color:#1f1a17;">Bliss Decor</h1>
              <p style="margin:10px 0 0; font-size:15px; color:#5f5852;">New contact message from your website</p>
            </div>

            <div style="padding:35px 40px;">
              <h2 style="margin:0 0 18px; font-family:Georgia, serif; color:#1f1a17; font-size:28px;">
                Contact Form Submission
              </h2>

              <div style="background:#faf7f2; border:1px solid #e7ddd1; border-radius:14px; padding:20px 24px; margin-bottom:24px;">
                <p style="margin:0 0 10px; color:#1f1a17;"><strong>Name:</strong> %s</p>
                <p style="margin:0 0 10px; color:#1f1a17;"><strong>Email:</strong> %s</p>
              </div>

              <div style="background:#ffffff; border:1px solid #e7ddd1; border-radius:14px; padding:22px 24px;">
                <h3 style="margin:0 0 12px; font-family:Georgia, serif; color:#1f1a17; font-size:22px;">
                  Message
                </h3>
                <p style="margin:0; color:#5f5852; font-size:15px; line-height:1.8; white-space:pre-line;">%s</p>
              </div>

              <div style="text-align:center; margin-top:30px;">
                <a href="mailto:%s"
                   style="display:inline-block; background:#1f1a17; color:#ffffff; text-decoration:none; padding:14px 28px; border-radius:10px; font-weight:600;">
                   Reply to Customer
                </a>
              </div>

              <p style="margin-top:30px; font-size:14px; color:#6d655d; line-height:1.7;">
                This message was sent from the Bliss Decor contact page.
              </p>
            </div>
          </div>
        </div>
    """.formatted(
            customerName,
            customerEmail,
            customerMessage,
            customerEmail
    );

    helper.setFrom(fromEmail);
    helper.setTo(fromEmail);
    helper.setReplyTo(customerEmail);
    helper.setSubject("New Contact Message - Bliss Decor");
    helper.setText(htmlContent, true);

    mailSender.send(message);
}
}