set :application, "open_project"
set :user, "open_project"
set :nginx_use_ssl, true
set :branch, :restore_all_feature
set :rails_env, "production"
set :puma_service_unit_name, :puma_ppp
set :puma_systemctl_user, :system

server "thape_ppp", user: "open_project", roles: %w{app db web}
