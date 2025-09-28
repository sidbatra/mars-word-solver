class ApplicationController < ActionController::Base
  protect_from_forgery with: :null_session
  
  def fallback_index_html
    render file: Rails.root.join('public', 'index.html')
  end
end
