-- Run after creating your user under Authentication > Users.
-- Replace the email below with that user's email.
insert into public.admins (user_id)
select id from auth.users where email = 'indrakumari1024@gmail.com';

-- Should return exactly one row.
select u.email from public.admins a join auth.users u on u.id = a.user_id;
